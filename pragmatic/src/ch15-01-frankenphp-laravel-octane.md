# FrankenPHP and Laravel Octane: Worker Mode Performance

By default, PHP boots your whole application on every request, framework included: it builds the container, loads the configuration, and frees everything once the response is sent. This is one reason why a PHP application can be slower than one that stays in memory.

**Worker mode boots the application once and handles many requests against that same booted instance**, resetting only what needs resetting between them.

```bash
composer require laravel/octane
php artisan octane:install --server=frankenphp
php artisan octane:start
```

FrankenPHP is a PHP application server written in Go. It runs PHP in worker mode natively, and in classic mode too, with built-in HTTPS and no separate web server:

```bash
frankenphp php-server --worker /path/to/public/index.php
```

The projects' own benchmarks show several times PHP-FPM's throughput for the same application code. Your gain depends on how much of each request was spent booting the framework.

In exchange, you have to watch global state. The same process now serves many requests, so a static property or a singleton holding request data can leak from one request to the next.

## When to reach for this

An application under measured load where profiling (see [Blackfire](ch15-04-blackfire-profiling.md)) shows that the framework bootstrap is the bottleneck.

## When it's the wrong fit

A low-traffic site or an internal tool. You would risk leaking state between requests without needing the extra throughput.

> **Under the hood:** [Reverb's WebSocket server](ch07-01-laravel-reverb-livewire.md) also keeps a PHP process alive, but it uses Fibers to hold many connections at once. In worker mode, the process handles one request at a time, one after another.
