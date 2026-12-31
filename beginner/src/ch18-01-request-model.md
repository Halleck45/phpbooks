# The PHP Request Model: Why PHP Is (Usually) Single-Threaded

A Node.js or Java server starts once and stays up. It handles every request that arrives while it is alive, and its memory lives on between them. If you are not careful, a variable set for one user can still be there for the next one.

PHP usually works differently. **Every HTTP request starts from zero.** The PHP process (or thread, depending on how your web server is set up) loads your script, runs it from the top, sends a response, and throws away every variable and every object. To keep something for the next request, you store it outside PHP: in a database, a file, or a cache such as Redis or Memcached.

<img src="images/ch18-always-on-vs-fresh-start.png" alt="On the left, an always-on server whose desk accumulates notes from one visitor to the next; on the right, a PHP request at a desk wiped clean before every visitor" width="600">

This is called a **shared-nothing** architecture. You already saw it in [Chapter 1](ch01-02-hello-world.md): `php hello.php` starts the interpreter, runs the script top to bottom, and exits. It works the same way behind a web server. With PHP-FPM (the FastCGI Process Manager, the standard way to run PHP behind nginx or Apache), several PHP processes, called workers, are ready, and each incoming request goes to one of them.

## Why you rarely need threads

With threads, one program does several things at once and shares its memory between them. A PHP script only handles one request, so it rarely needs that. **To serve many users at the same time, the server runs many PHP processes side by side.** It is like a post office with ten counters, each serving one customer. PHP-FPM manages the counters for you.

<img src="images/ch18-worker-pool.png" alt="A post office with a row of counters, each staffed by a PHP elephant serving one visitor, with newcomers directed to the next free counter by PHP-FPM" width="600">

**Two requests cannot change the same variable at the same time**, because each one has its own memory. In a server where threads share memory, you have to prevent this yourself, and mistakes there are hard to find.

## When PHP runs differently

There are three exceptions to this model.

When some work should not delay the response (sending an email, resizing an uploaded image), you can do it in a separate process. The [next section](ch18-02-queues-and-processes.md) explains how.

Long-running PHP processes do exist. Command-line daemons, queue workers, and newer tools such as Swoole servers keep one process alive for a long time. **In such a process, variables stay in memory from one task to the next, so you have to clean them up yourself.**

Opcache, PHP's bytecode cache, does share compiled code across requests to save time. It does not share your variables.
