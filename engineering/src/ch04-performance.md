# Performance

**On a typical web request, PHP spends most of its time waiting for a database or the network, so the speed of the language matters little. On CPU-bound computation, PHP is faster than Python and slower than Go, Rust, Java, and C#.** This chapter covers both cases.

Before looking at numbers, decide which kind of speed you need. Throughput is how many requests a machine can serve per second, which you need for capacity planning. Latency is how long one request takes, which your users notice. Computational speed is how fast a calculation finishes, which matters for a background job with heavy numeric work. With PHP's one-request-per-process model, described in [The Runtime](ch02-runtime.md), throughput and latency depend mostly on your I/O and on your server configuration. A small benchmark of numeric code tells you about the third kind, and very little about a web application.

## The end of the TechEmpower benchmark

For years, people compared web frameworks across languages with the TechEmpower Framework Benchmarks. Its authors stopped the project on 24 March 2026, and its GitHub repository is archived. The last completed round, Round 23, was published on 17 March 2025 and covered more than 330 framework implementations. I do not use it here, because nobody will update it. I use two other sources: the benchmark published with PHP's JIT proposal, and a cross-language benchmark suite that is still maintained.

## The JIT on a web request

I introduced PHP's Just-In-Time compiler in [The Runtime](ch02-runtime.md). This is the benchmark that its own authors published in their RFC:

<div class="chart">

{{#include charts/ch04-jit.svg}}

</div>

On a WordPress request, they measured 326 requests per second with the JIT and 315 without it, a difference of about 3 percent. WordPress spends most of a request in database queries and other I/O, and the JIT only speeds up computation. If someone shows you a much larger gain on a web application, ask what they measured.

The JIT is more useful for CPU-bound work: a command line script that processes images, a background worker that runs a numeric simulation, or a queue consumer that transforms large strings or arrays. Before you enable it, estimate how much of your workload is computation and how much is waiting.

## Compared with Python

The Computer Language Benchmarks Game is an independent suite of benchmarks across languages. Its maintainers compared PHP 8.4.1 with Python 3.13 on tasks including fannkuch-redux, n-body, and spectral-norm, three CPU-bound programs with no I/O. PHP was **faster than Python on most of them, by roughly one and a half to two times**.

| Task | What it stresses | Which language was faster |
|---|---|---|
| fannkuch-redux | Permutation generation, tight loops | PHP |
| n-body | Floating-point arithmetic, simulation | PHP |
| spectral-norm | Matrix and vector math | PHP |

These are small programs that only do computation, and they do not tell you how a web application would perform in either language. They do show that, for CPU-bound work, you should compare PHP with a compiled language, and not only with Python.

<img src="images/ch04-performance.png" alt="A track with two lanes: in the top lane a hare leads, an elephant runs second and a tortoise last; in the bottom lane the same three runners all wait in a queue at a counter while a clerk searches filing cabinets. A person with a stopwatch looks from one lane to the other." width="560">

> **The limit.** On sustained CPU-bound work, PHP is slower than Go, Rust, Java, and C#. I did not find a primary source that gives a single reliable ratio, so I do not print one, but do not conclude that the gap is small. If your application mostly does heavy numeric computation, read [Where PHP Is the Wrong Choice](ch09-wrong-choice.md).

**What to verify yourself.** The Computer Language Benchmarks Game publishes its current results, along with the hardware and the version of each language. Choose a task that resembles your own workload and rerun it. To measure how many requests PHP can handle, run your own application on your own PHP version, with opcache and the JIT configured as in production, and use the script in [The Evaluation](ch10-the-evaluation.md) to check that configuration.

In production, you also need to know what happens when traffic grows and you add machines, which I cover in [Scale](ch05-scale.md).
