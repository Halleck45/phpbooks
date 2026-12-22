# How PHP Runs

**PHP runs your script once, for one request, and then exits.** There is no server object you instantiate, no `listen()` call, no event loop. Something outside PHP (a web server, or you at a terminal) starts the interpreter, the interpreter runs a file from top to bottom, and everything it allocated is freed when the file ends.

The other chapters refer back to this model.

## Two ways in

From a terminal, PHP behaves like Python or Ruby:

```bash
php hello.php
php -r 'echo PHP_VERSION, PHP_EOL;'
php -a          # interactive shell
php -l file.php # syntax check only
php -S localhost:8000   # development web server, current folder as document root
```

On the web, PHP is not the server. **The web server receives the HTTP request and hands it to PHP**, most often through PHP-FPM, a pool of PHP processes waiting behind nginx, Apache or Caddy. One process takes the request, runs the script the URL maps to, writes the response, cleans up, and goes back to waiting for the next one. The pool has as many processes as you configure, and since they are separate processes, they can use all your cores without threads.

<img src="images/ch01-request-lifecycle.png" alt="A loop of four stages: a browser sends a request, a fresh elephant wakes up in an empty room, it builds the response at a workbench, then hands it over and the room is wiped clean for the next request" width="560">

The layer that connects the interpreter to the outside world is called a SAPI (server API). The command line, FPM and Apache's `mod_php` are three SAPIs on top of the same engine.

## Shared nothing

**Nothing survives from one request to the next inside PHP.** A static property you set, a global you assign, a connection you open, an object you cache in an array: all of it exists for one request and is gone.

```php
<?php
declare(strict_types=1);

final class Counter
{
    public static int $hits = 0;
}

Counter::$hits++;
echo Counter::$hits; // 1, on every single request, forever
```

Run that under a web server, refresh the page a hundred times, and it prints 1 a hundred times. In Node or Java the same code would count to 100.

This has several consequences:

- **A bug affects one request.** A memory leak, an infinite loop, an uncaught exception: the process handling that request dies or is recycled, and the next request gets a fresh one.
- **You scale by adding processes and machines.** Nothing in the application needs to be thread-safe, because nothing is shared.
- **State lives outside PHP.** Sessions go to files, a database, or a key-value store. Caches go to OPcache and APCu (memory shared between the processes of one machine) or to an external store like Redis or Memcached. The database connection is opened at the start of a request and closed at the end; if you need pooling, put a pooler in front of the database.
- **You pay the startup cost on every request.** Core developers have therefore made PHP start quickly, and you will hear a lot about autoloading, OPcache, and preloading.

> If you find yourself designing a singleton to "keep the connection open between requests", stop: PHP frees everything at the end of the request.

## The bytecode cache

Reading and compiling every file on every request would be slow. **OPcache keeps the compiled form of each file in shared memory**, and the next request reuses it. It ships with PHP, and you should enable it on every production server.

In development, OPcache checks file timestamps and recompiles what changed, so you can edit a file and refresh the page, with no build step and no watcher. In production, timestamp checks are usually disabled for speed, which means **a deployment must reset the cache**: restart FPM, or call `opcache_reset()`. If you deploy and nothing changes, check this first.

OPcache also hosts the JIT compiler (PHP 8.0). It mostly helps CPU-bound scripts. On a typical web application you may see little difference, so measure before you rely on it.

## Long-running PHP

You can also opt out of the shared-nothing model. **Several runtimes keep your application in memory across requests**, the way a Node or Java server does: FrankenPHP in worker mode, RoadRunner, and Swoole or OpenSwoole. Your bootstrap runs once, then a loop hands you requests.

<img src="images/ch01-two-runtime-modes.png" alt="Left: a row of small identical rooms, each with a fresh elephant, one request in and one response out of each, then the room emptied. Right: one big room with one elephant staying put while a queue of requests files past its desk" width="620">

You no longer pay the bootstrap cost on each request, and you can keep connections open. In exchange, you have the problems you already know from other languages: state leaks between requests unless you clean it, a memory leak grows, and the static counter above counts to 100. Frameworks that support these runtimes reset their containers between requests for exactly this reason. Start with FPM, and move to a worker runtime if your measurements show that you need one.

## What is in the box

The interpreter is a C core plus extensions, some bundled and always on, some compiled in at build time, some installed separately. `php -m` lists what your build has. The ones you will notice missing on a fresh install are usually `pdo_mysql` or `pdo_pgsql` (database drivers), `intl` (Unicode collation, formatting), `mbstring` (multibyte strings), `curl`, `gd` or `imagick` (images), and `xdebug` (debugger, development only).

Your package manager provides them as separate packages (`php-intl`, `php-mbstring`, and so on). The official Docker image provides `docker-php-ext-install`. Extensions not shipped with PHP come from PECL, or from PIE, the newer Composer-style installer for extensions.

Configuration lives in `php.ini`. **The command line and FPM read different ini files**, which is why a script behaves one way in a terminal and another under the web server. `php --ini` shows which files the CLI loads; `phpinfo()` in a page shows what FPM loads. Check two settings from the start: `memory_limit` (128 MB by default under FPM, unlimited in the CLI) and `max_execution_time` (30 seconds under FPM, unlimited in the CLI).

## The trap

Coming from a long-running runtime, the first mistake is to expect memory to persist: a cache in a static array, a "connection pool" class, a counter for rate limiting. Under FPM these are emptied after each request, without any error. The second mistake is the opposite: after moving to a worker runtime, a request-scoped value stored in a static ends up shared between users.

If a piece of state needs to outlive the request, put it in the database, a cache store, or the session.

The code you write inside that script is covered in [Syntax](ch02-syntax.md).
