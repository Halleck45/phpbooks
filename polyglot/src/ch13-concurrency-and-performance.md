# Concurrency and Performance

**PHP is synchronous by design: one process runs one request and blocks on every I/O call.** The language has no event loop, no `async` keyword and no goroutines. To handle several requests at once, the FPM pool runs as many copies of your script as you have configured, each one in its own memory, and the operating system schedules them across cores.

If you come from Node, this may look like a step backward. Node needs an event loop because one process serves every connection, so one blocking call would freeze them all. Under FPM, each request has its own process, so a database query that takes 40 milliseconds holds one worker for 40 milliseconds and does not delay the others.

<img src="images/ch13-processes-vs-loop.png" alt="Left panel: one juggler elephant keeping many balls in the air, labelled event loop. Right panel: a row of elephants each calmly holding one ball, labelled process pool. Both panels have the same number of balls" width="620">

## What you do not get

There are no threads in userland. A `parallel` extension exists for thread-safe (ZTS) builds, and few people use it. The standard build is NTS, non-thread-safe, because the shared-nothing model never needed threads.

There is also no built-in scheduler. **Fibers (PHP 8.1) are stackful coroutines: a function can suspend itself, and whoever holds the fiber can resume it later.** PHP does not decide when to resume a fiber and does not multiplex sockets. Async libraries do that part, so that ordinary-looking code can yield while it waits.

```php,norun
<?php
declare(strict_types=1);

$fiber = new Fiber(function (string $greeting): string {
    $name = Fiber::suspend('who is there?');

    return "$greeting, $name";
});

$question = $fiber->start('Hello');   // runs until suspend()
echo $question, PHP_EOL;              // who is there?

$fiber->resume('Ada');                // runs to the return
echo $fiber->getReturn(), PHP_EOL;    // Hello, Ada
```

You may read code like this inside a library, and you will rarely write it in an application. It is close to Python's generator-based coroutines before `asyncio` existed: you had to bring your own event loop.

## When you do need async

Some workloads do not fit one-request-one-process: a websocket server holding ten thousand idle connections, long polling, a crawler making a hundred outbound HTTP calls at once. **For those, you can install an async runtime, as a library or an extension.** Alphabetically: AMPHP, ReactPHP, and Swoole or its fork OpenSwoole, the last two being extensions. The first two are pure PHP built on fibers and stream selection; Swoole brings its own event loop in C.

The worker runtimes from [How PHP Runs](ch01-how-php-runs.md), FrankenPHP and RoadRunner, do something else: they keep your application booted between requests, which saves the startup cost, and each worker still handles one request at a time.

A typical web application needs none of these. If you only need to serve more requests, first try adding FPM workers in the configuration.

## Background work

By default a web request has thirty seconds to run. Move anything longer, or anything the user does not wait for, out of the request.

**Use a queue and a worker.** The request pushes a job (a row in a table, a message in a broker) and returns. A CLI script, started by a process supervisor, loops forever pulling jobs and running them. It has no time limit and no memory limit unless you set them, so set them: `memory_limit` in the ini, and a counter that exits cleanly after a few thousand jobs so the supervisor restarts a fresh process. PHP frees memory at the end of a request, but this script never ends, so a leak would keep growing.

Cron covers the scheduled case. In the CLI you can also use a few functions: `proc_open()` runs a subprocess with pipes, `pcntl_fork()` forks the current one (CLI only, never under FPM), and `curl_multi_exec()` performs parallel HTTP requests with no library at all:

```php,norun
<?php
declare(strict_types=1);

$urls = ['https://example.com/a', 'https://example.com/b', 'https://example.com/c'];
$multi = curl_multi_init();
$handles = [];

foreach ($urls as $url) {
    $handle = curl_init($url);
    curl_setopt($handle, CURLOPT_RETURNTRANSFER, true);
    curl_multi_add_handle($multi, $handle);
    $handles[$url] = $handle;
}

do {
    $status = curl_multi_exec($multi, $running);
    if ($running) {
        curl_multi_select($multi);
    }
} while ($running && $status === CURLM_OK);

foreach ($handles as $url => $handle) {
    echo $url, ': ', strlen((string) curl_multi_getcontent($handle)), " bytes\n";
    curl_multi_remove_handle($multi, $handle);
}
```

The three requests run in parallel, so you wait about as long as the slowest one takes.

## Where the time goes

**The interpreter is rarely the bottleneck.** A request spends its time waiting on the database, the cache, the filesystem and other services. If a loop runs in two milliseconds and a query takes eighty, work on the query.

The most important setting is OPcache, described in [How PHP Runs](ch01-how-php-runs.md). Make sure it is on and that `opcache.memory_consumption` is large enough for the whole codebase (`opcache_get_status()` tells you). You can then try two more settings:

- **Preloading** (`opcache.preload=preload.php`) compiles a list of files once at FPM startup and keeps them linked in memory, so classes need no autoloading at all. It requires a restart to pick up changes, which is why it is a production setting.
- **The JIT** compiles hot code paths to machine code. It makes CPU-bound work faster, sometimes a lot, and makes a typical web request faster by very little. Enable it (`opcache.jit=tracing`, `opcache.jit_buffer_size=64M`), measure, keep it if it helped.

Autoloading has a cost, and Composer can remove most of it. `composer dump-autoload -o` generates a class map so no filesystem lookup happens per class; `--classmap-authoritative` goes further and never touches the filesystem for a class that is not in the map. Both belong in the deployment script. `realpath_cache_size` in the ini, a few megabytes, keeps PHP from re-resolving paths on every request.

## Measuring

Measure before you change any of the above. PHP has functions for time and for memory:

```php
<?php
declare(strict_types=1);

$numbers = range(1, 1_000_000);

$start = hrtime(true);
$doubled = array_map(fn (int $n): int => $n * 2, $numbers);
$mapTime = hrtime(true) - $start;

$start = hrtime(true);
$doubled = [];
foreach ($numbers as $n) {
    $doubled[] = $n * 2;
}
$loopTime = hrtime(true) - $start;

printf("array_map: %.1f ms\n", $mapTime / 1e6);
printf("foreach:   %.1f ms\n", $loopTime / 1e6);
printf("peak memory: %.1f MB\n", memory_get_peak_usage() / 1e6);
```

Both lines land in the tens of milliseconds for a million elements. The gap between them is small and depends on the PHP version. A million iterations cost less than one slow query, so write the version you find easier to read.

For a real profile, Xdebug has a profiler mode (`xdebug.mode=profile`) that writes call graphs your editor can open, and sampling profilers exist as extensions for production, where Xdebug's overhead is unacceptable. Point either at one slow request and read the top of the list.

Measure memory too. If a request builds a hundred-thousand-row array and dies at `memory_limit`, use a generator, as [Functions and Closures](ch05-functions-and-closures.md) showed, before you raise the limit. `unset()` releases a variable, and the garbage collector handles reference cycles on its own; `gc_collect_cycles()` forces a pass, which a long-running worker may call between jobs.

<img src="images/ch13-where-time-goes.png" alt="A horizontal bar showing one web request as a timeline. A thin slice at the left is labelled PHP, then a long stretch labelled database, then a medium one labelled HTTP call, then a thin slice labelled PHP again. A small elephant points at the long database stretch with a magnifying glass" width="560">

## The trap

The first mistake is adding an async runtime to a CRUD application because your last language needed one. You would have to use fiber-aware libraries and watch for state shared between requests, which cannot happen under FPM. You would gain little, because under FPM the requests do not wait for each other.

The second is optimising without measuring. When you enable the JIT, generate the class map or rewrite a loop, time the slow path with `hrtime()` before and after.

If the last PHP you wrote had `mysql_query` in it, read [Returning to PHP After Years Away](ch14-returning-developer.md).
