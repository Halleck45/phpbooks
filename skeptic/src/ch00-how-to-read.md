# How to Read This Book

Someone is asking you to take PHP seriously, and you would rather not. The language is thirty years old, you associate it with the worst code you have ever been shown, and nobody at the conferences you follow talks about it. You also keep coming across it: in the stack of a company you respect, on the job board, behind a site that handles more traffic than yours. In this book I collected the evidence I could find on both sides.

**Every figure in this book has a source and a date, and the appendix lists them so you can check each one.** A number in the text is followed by where it comes from and when, in a short parenthesis. A vendor figure, a self-reported case study or a synthetic benchmark is labelled as such in the same sentence as the number, and when I do not know something, I say so.

## Why the doubt is reasonable

PHP earned its reputation. For its first decade the language was very permissive: variables appeared from nowhere, `"abc" == 0` was true, errors were printed into the page and execution went on, database queries were built by string concatenation, and the standard library grew one function at a time with whatever name its author preferred that week. A generation learned to program on that PHP and wrote a great deal of it, and much of that code still runs. Most of what you have been shown as "PHP" comes from that period.

The language you would evaluate today has changed a lot since. In PHP 7 (2015), the core developers rebuilt the engine and added scalar type declarations. In the PHP 8 series (from 2020), they added union types, `match`, named arguments, attributes, enums, `readonly` properties, first-class callables and a JIT compiler, and changed the interpreter so that it throws in many cases where it used to guess. They have shipped a release every year since, in late November or early December. The PHP Foundation has employed core developers since 2021, PHP projects share one package manager, Composer, and with a static analyser (PHPStan or Psalm) you get many of the checks a compiler would do. The current syntax is in [The Language in 2026](ch05-the-language.md), and the people who ship it are in [Governance and Longevity](ch07-governance.md).

Some of the reputation is still deserved. Strings are byte sequences, the standard library keeps its historical names, there are no generics and no threads in userland, and the runtime is synchronous by default. A large share of the PHP running on the public web is old, because the hosting that runs it is old. Each of these limits sits in the chapter where you would look for it, next to the current practice around it, and [Where PHP Is the Wrong Choice](ch09-wrong-choice.md) collects the cases where I would advise you to pick something else.

<img src="images/ch00-two-columns.png" alt="A sheet of paper divided in two columns by a vertical line. The left column is headed with a check mark and holds a few neat bars and a small elephant; the right column is headed with a cross and holds a few bars too. A hand holds a pen over the sheet, filling both columns" width="560">

## The questions, in order

Each chapter answers one question you would ask, in the order of a due-diligence review, from the outside in.

[Footprint](ch01-footprint.md) asks who runs on PHP and at what scale, and answers with web share data, with the platforms built on it, and with organisations that describe their PHP production in their own words. [The Runtime](ch02-runtime.md) explains the execution model, because most of what PHP does well and most of what it cannot do follow from it. [Throughput and Latency](ch03-throughput-and-latency.md) and [Concurrency](ch04-concurrency.md) give the performance figures, with the benchmark round, the hardware and the test named, and with the languages that beat PHP on the same test on the same chart.

[The Language in 2026](ch05-the-language.md) is the shortest possible tour of the syntax, for those who judge a language by reading it. [The Ecosystem](ch06-ecosystem.md) counts packages, frameworks and tools. [Governance and Longevity](ch07-governance.md) covers the RFC process, the release calendar, the security process and the money, and [Cost of Ownership](ch08-cost.md) looks at hiring, hosting and upgrades.

[Where PHP Is the Wrong Choice](ch09-wrong-choice.md) lists the workloads PHP does not suit. [An Evaluation in One Week](ch10-evaluation.md) is a protocol: what to install, what to measure and what to read, so that you can decide from your own numbers.

## The rules I follow

**Comparisons are symmetrical.** When a chart shows PHP ahead of a language on one measure, the text names a measure where that language is ahead, when one exists. The mainstream options you would expect to see, Node.js, Python, Java, C#, Go, Ruby, are never left off a chart because they would look good on it.

**I name a company only with evidence.** A company appears here only when its own engineers, in a blog post, a talk, a repository or a report, say it runs PHP in production, and the appendix links to that document with its date. Companies that run Hack on HHVM, a language that forked from PHP, are not presented as PHP users.

**I recommend no framework or tool.** They appear in alphabetical order. The PHP Foundation, under whose umbrella this book is published, promotes the language and its standards and favours no vendor, and I follow the same rule.

## How to check it

Every chapter ends with something you can verify in an afternoon: a public dashboard to open, a benchmark to rerun on your own hardware, a command to type. I may have got a figure wrong, and some will have aged since I wrote them; you will find the URL of each one in [Sources](appendix-01-sources.md).

The first question, and the one I started with too, is who runs on PHP.
