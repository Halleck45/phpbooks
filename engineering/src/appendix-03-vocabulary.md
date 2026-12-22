# Appendix C: Vocabulary

This appendix defines the technical terms used in this book, with a link to the chapter that explains each one.

**Composer.** PHP's dependency manager. It downloads the packages your project needs from Packagist, writes their exact versions in a lockfile, and checks each package against a hash, so that you always install the same code. See [Cost](ch07-cost.md).

**Coroutine.** A function that can pause and continue later from the same point. PHP's Fibers and Swoole both use this idea. See [The Runtime](ch02-runtime.md).

**Fibers.** A language feature added in PHP 8.1. You pause a fiber with `Fiber::suspend()` and continue it with `Fiber::resume()`. Only one fiber runs at a time, so this is concurrency and not parallelism. See [The Runtime](ch02-runtime.md).

**FPM (FastCGI Process Manager).** The traditional way to run PHP behind a web server: a pool of processes, each handling one request at a time. See [The Runtime](ch02-runtime.md) and [Scale](ch05-scale.md).

**JIT (Just-In-Time compiler).** Added in PHP 8.0. It translates frequently used code to machine code while the program runs. It helps with numeric computation, and very little with a typical web request. See [The Runtime](ch02-runtime.md) and [Performance](ch04-performance.md).

**Opcache.** An extension bundled with PHP since version 5.5. It keeps compiled bytecode in shared memory, so that PHP does not compile the code on every request. It has to be loaded in `php.ini`. See [The Runtime](ch02-runtime.md).

**Packagist.** The public registry where Composer finds packages. It is free to use and to publish on. See [Cost](ch07-cost.md).

**PSR (PHP Standards Recommendation).** A standard that framework and library authors choose to follow, for example for autoloading, logging, or HTTP messages, so that you can use their libraries together. See [The Reputation](ch01-introduction.md).

**RFC (Request for Comments).** A public proposal to change PHP. A change to the language needs a two-thirds majority in a vote. See [Governance and Versions](ch08-governance-and-versions.md).

**SAPI (Server API).** The interface between PHP and the program that runs it, such as FPM or the command line. Read `PHP_SAPI` to find out which one you are using. See [The Evaluation](ch10-the-evaluation.md).

**Shared-nothing.** PHP's default way of running: it starts the application for each request, sends the response, and discards everything in memory. You store anything you want to keep outside PHP. See [The Runtime](ch02-runtime.md) and [Scale](ch05-scale.md).

**Static analysis.** Checking code for errors, such as wrong types, without running it. In PHP, you can use PHPStan or Psalm, and both can also check generic types written in comments. See [Who Maintains It](ch06-who-maintains-it.md) and [Where PHP Is the Wrong Choice](ch09-wrong-choice.md).

**Worker mode.** A way of running PHP, available in FrankenPHP and RoadRunner, where the application stays in memory for many requests. Anything your code keeps in memory stays there, so you restart the workers periodically to limit memory growth. See [The Runtime](ch02-runtime.md).
