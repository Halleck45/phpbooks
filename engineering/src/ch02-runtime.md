# The Runtime

**PHP executes one request per process or thread, on the Zend Engine, and by default it keeps nothing in memory between two requests.** This is called a shared-nothing model. Several other chapters refer to it, because it affects performance, scaling, and the kinds of applications you can build.

For every request, PHP starts the application, runs your code, and discards everything: variables, database connections, and data cached in memory. The advantage is isolation. If your code leaks memory during one request, the leak does not accumulate over a thousand requests, and if a request crashes, it does not corrupt the data of the next one. The disadvantage is the repeated work: each request opens its own database connection, and loads the routes and configuration again, unless you cache them.

PHP also compiles source code to bytecode before running it, and without a cache it does so on every request. With opcache, included in PHP since version 5.5, the bytecode stays in shared memory and the next requests skip the compilation. Opcache is a `zend_extension`, which has to be loaded in `php.ini`. Most Linux distributions enable it in their packages, but it is not enabled by PHP itself, so check it on your own servers.

<img src="images/ch02-runtime.png" alt="A hotel corridor with three identical rooms: a guest with an envelope settles into the first, an elephant in a housekeeping apron strips and cleans the second, and the third is made up and empty, waiting." width="560">

## Type declarations

In PHP, you can declare the type of a parameter or a return value, and the engine checks it when the code runs:

```php
<?php

declare(strict_types=1);

function total(float ...$prices): float
{
    return array_sum($prices);
}

total(9.99, "4.50"); // TypeError: total(): Argument #2 must be of type float, string given
```

Without `declare(strict_types=1)`, PHP would convert the numeric string `"4.50"` to a float and continue. With it, you get a `TypeError` on the line that passes the wrong type. You have to add this declaration to each file, so when you evaluate a codebase, check whether its authors did.

## Serving models

There are three common ways to serve a PHP application, in alphabetical order: FrankenPHP, PHP-FPM behind a web server, and RoadRunner. PHP-FPM is the traditional one, and the default in most hosting environments. It manages a pool of worker processes, each handling one request at a time, and keeps no application state between requests.

With FrankenPHP and RoadRunner, you can also use a "worker mode", where the application starts once, stays in memory, and handles many requests one after the other. In FrankenPHP, most superglobals (`$_GET`, `$_POST`, `$_COOKIE`, `$_FILES`, `$_SERVER`, `$_REQUEST`) are reset between requests, so one visitor's form data does not appear in the next visitor's request. `$_ENV` is not reset, and neither is anything your own code keeps in memory. The authors of FrankenPHP write in their documentation that PHP "was not originally designed for long-running processes", and recommend restarting the workers periodically to limit memory growth. RoadRunner is an application server written in Go that manages a pool of long-lived PHP workers.

## The JIT compiler

PHP 8.0 added a Just-In-Time compiler, which translates frequently used code to machine code while the program runs. This helps with numeric computation. It helps much less with a typical web request, where PHP spends most of its time waiting for a database or the network. The authors of the RFC that introduced it published a benchmark of a WordPress request:

<div class="chart">

{{#include charts/ch04-jit.svg}}

</div>

They measured 326 requests per second with the JIT and 315 without it, a difference of about 3 percent. If you run a web application, do not expect the JIT to make it noticeably faster. In [Performance](ch04-performance.md), I cover the numeric tasks where it matters more.

## Concurrency without threads

By default, a PHP process waits while it reads from a database or the network. To handle several such tasks in one process, there are four options. AMPHP is a set of libraries built around an event loop: while one task waits, the process works on another. ReactPHP is, in the words of its documentation, a low-level, event-loop-based library, for servers and clients with many open connections. Swoole (or OpenSwoole) is an extension written in C that turns PHP's blocking I/O calls into non-blocking ones. Fibers, part of the language since PHP 8.1, are functions that you can pause with `Fiber::suspend()` and continue with `Fiber::resume()`.

With all four, PHP switches between tasks and runs the code of only one at a time. This is concurrency. It is different from parallelism, where two tasks run at the same instant on two CPU cores.

> **The limit.** You cannot use threads in PHP without a third-party extension. The `parallel` and `pthreads` PECL extensions exist, but few projects use them. If you need two CPU-bound tasks to run at the same instant inside one process, none of the four options above will do it. I come back to this in [Where PHP Is the Wrong Choice](ch09-wrong-choice.md).

**What to verify yourself.** On any machine with PHP installed, run:

```bash
php -v
php -i | grep -i opcache
```

With the first command, you see the PHP version and usually the SAPI (FPM, CLI, or another one). With the second, you see whether opcache is loaded on that machine. The command line and the web server can use different `php.ini` files, so also check the output of `phpinfo()` on a web page.

[Who Runs PHP](ch03-who-runs-php.md) covers who uses PHP in production, and at what scale.
