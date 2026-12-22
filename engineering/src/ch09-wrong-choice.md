# Where PHP Is the Wrong Choice

**Do not choose PHP for parallel computation, for machine learning and numeric data science, or if your organization cannot upgrade before the end of security support. It is also a weaker choice for native desktop or mobile applications, and for heavy, sustained CPU computation.** This chapter explains each case, and what you can do about it.

## Parallelism

As explained in [The Runtime](ch02-runtime.md), PHP has no built-in threads. Fibers, added in PHP 8.1, let you switch between tasks while one of them waits, which is useful for I/O, but only one fiber runs at a time. The `parallel` and `pthreads` PECL extensions give you operating system threads, but they come from third parties and few projects use them. If you need two CPU-bound tasks to run at the same instant inside one process, choose another language.

Real-time communication also needs extra work. With a WebSocket, the connection stays open and the server sends data when it wants, while PHP-FPM handles one request and one response at a time. You can use an async tool such as Swoole or OpenSwoole, or a server designed for long-lived connections, but you have to install and operate it. In some other languages, this is part of the standard setup.

## Heavy computation

On the CPU-bound benchmarks in [Performance](ch04-performance.md), PHP is faster than Python, and slower than Go, Rust, Java, and C#.

| Comparison | What the evidence shows |
|---|---|
| PHP vs Python, CPU-bound tasks | PHP faster, by roughly 1.5 to 2x |
| PHP vs compiled/JIT-mature languages | PHP slower; I found no single reliable ratio |

If your application spends most of its time computing, for example in a large numeric simulation or when transforming a lot of data in memory, you can write it in PHP, but it will run faster in one of those four languages. If a vendor compares PHP only with Python for this kind of work, ask for a comparison with them.

## Native mobile and desktop applications

The PHP project does not provide a toolkit for native desktop or mobile applications. NativePHP, a community project built on Laravel, packages a PHP application for desktop and mobile app stores, and its authors say that it was used in production as of 2026. It is recent, and tied to one framework, so I would not choose it for a flagship product over Swift, Kotlin, or an established cross-platform toolkit.

<img src="images/ch09-wrong-choice.png" alt="At a tool-hire counter, an elephant offers a hammer while the shopkeeper shakes their head and points at a heavy drill press on the shelf; on the counter, a sketch of a stack of metal plates to be drilled." width="560">

## Machine learning and data science

I know of no PHP library comparable to NumPy, pandas, PyTorch, or TensorFlow in maturity, community, or support for hardware acceleration. To check, search for numeric computing or machine learning on Packagist and in PHP's extension index, then do the same search in Python's package index.

## Long-running processes

The authors of FrankenPHP write in their documentation that PHP "was not originally designed for long-running processes". You can run PHP workers for a long time, but their memory use may grow, so you have to restart them periodically, as explained in [The Runtime](ch02-runtime.md) and [Scale](ch05-scale.md).

## Generics

There are no generics in PHP. You can describe generic types in comments, with `@template`, and check them with PHPStan or Psalm during development. PHP itself ignores these comments when the code runs. If you require generics checked by the compiler, choose another language.

## Applications on old versions

Roughly 28 percent of PHP websites are still on PHP 7.x, unsupported since November 2022, and close to 8 percent on PHP 5, unsupported since 2018 or 2019 (see [Governance and Versions](ch08-governance-and-versions.md)). If you take over one of these applications, through an acquisition, an internal tool, or a vendor, you also take over its security problems and the cost of upgrading it. Estimate that cost separately from your evaluation of current PHP.

> **The limit.** You will not solve any of these problems by choosing a different PHP framework. For most of them, you will need another tool or another language next to PHP.

**What to verify yourself.** Read the documentation on Fibers in the PHP manual, and check whether they are enough for your workload. Then take the most demanding computation in your project, write it in PHP and in the language you would use instead, and measure both.

[The Evaluation](ch10-the-evaluation.md) lists the checks from every chapter, so that you can run them yourself before you decide.
