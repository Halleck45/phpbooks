# Where PHP Is the Wrong Choice

There are several workloads for which I would advise against PHP. **PHP is the wrong choice for CPU-bound computation, for services whose job is to hold many long-lived connections, for anything that runs outside a server, and for teams whose skills, platform and scale have already carried them somewhere else.** Often only one part of your system falls into these cases, and you can write that part in another language.

## Computation

The n-body program takes 204 seconds in PHP with the JIT off, against 8.6 for Node.js, and the JIT narrows that gap without closing it, as [Throughput and Latency](ch03-throughput-and-latency.md) showed. On code that keeps a core busy, the interpreter sits in the class of Python and Ruby, an order of magnitude behind V8, the JVM, .NET, Go and Rust. PHP also lacks numerical libraries: no array library with the reach of NumPy, no dataframe library with the reach of pandas, no machine learning framework that a research team would recognise. The packages that exist are few and maintained by small groups, and I found no scale figure to cite for any of them.

If your product is a model, a simulation, a signal processing pipeline or a large batch computation, use Python for the ecosystem or a compiled language for the speed. If that product also has a web front, PHP may still fit there.

## Long-lived connections

Ten thousand idle connections cost ten thousand processes under PHP's default model, which takes far too much memory. You can use the async runtimes of [Concurrency](ch04-concurrency.md), and the Swoole entry serves 3.5 million pipelined requests per second on the plaintext test. But they are libraries and extensions with their own I/O clients, and most of the ecosystem's packages were written for the blocking model. A chat backend, a multiplayer game server, a trading gateway, a streaming pipeline or a push notification service is the normal case for Node.js, Go, Elixir and Erlang, Java or C#, and those ecosystems have the libraries to match.

PHP does not suit latency budgets under a millisecond either. The floor of a PHP-FPM request is below a millisecond on an idle machine, and nothing built on it stays there under load, so a system with that budget is written in a compiled language.

## Outside the server

PHP is a language for servers. It has a command-line interpreter, and a great deal of tooling is written with it, but for desktop applications, mobile applications, browsers, embedded devices or the distribution of a standalone binary to end users, I would not advise any team to use it. If your users do not run a PHP interpreter, write the tool you give them in something else.

<img src="images/ch09-toolbox.png" alt="A workshop wall with tools hung in outlines. An elephant stands in front of it, putting a wrench back in its outline and reaching for a different tool. On the bench below, a half-finished object that clearly needs the second tool" width="560">

## Language-level guarantees

A `match` with a missing arm throws at runtime, and nothing warns you earlier unless you run an analyser. As described in [The Language in 2026](ch05-the-language.md), types are enforced at runtime, at the boundaries of functions and properties, with no generics in the language, no compile step, no ownership or lifetime model and no exhaustiveness checking. To compensate, teams run a static analyser at its strictest level in every build, and get many of the checks a compiler would do. If you need the compiler to guarantee those properties, because of the domain, the regulator or the size of the codebase, TypeScript, Java, C#, Kotlin, Go or Rust will serve you better.

## Teams and scale

One professional developer in five wrote PHP last year, one in eleven names it a primary language, and its share of the web has fallen from 80 to 70 percent in a decade. [Footprint](ch01-footprint.md) also documents the companies that left PHP, and they left for Java, Go or TypeScript when a web monolith had grown into a set of services: Zalando in 2010, Trivago in 2021, Dailymotion and BlaBlaCar in 2025 and 2026. Their public documents give the architecture as the reason, and do not mention the runtime's cost.

If your engineers already work in another language, on a platform built for it, adding PHP for a new service gains you little. PHP's main operational advantage is that it is simple to run, and you lose that by running a second stack. And if your company has reached the scale where it rewrites its monolith into typed compiled services, you are doing what the companies above did when they left PHP, and what others did when they left Ruby or Python.

## Where PHP fits

The same evidence supports choosing PHP for request-and-response web applications at any scale you are likely to reach: content, commerce, back offices, APIs, the platforms of [Footprint](ch01-footprint.md) and the custom applications built beside them. It suits teams that want no long-running process to look after and that want to deploy by copying files, and organisations that must run software for a decade on hosting they do not control, where the installed base and the four-year support window matter more than throughput. It also suits products where most of the difficulty is in the business rules.

> The limit of this chapter: I only cover the cases I have evidence for. If your domain is not listed, run the week described in [An Evaluation in One Week](ch10-evaluation.md) before you decide.

## What to verify yourself

Write down the one workload in your product that worries you most, and look for it above. If it is here, follow the advice unless your own measurement contradicts it. If it is not, measure it during the week of [An Evaluation in One Week](ch10-evaluation.md).
