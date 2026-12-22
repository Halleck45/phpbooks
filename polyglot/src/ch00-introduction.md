# Introduction

You have been handed a PHP codebase, probably without asking for it. You open the first file, you see `$this->` and `->` and `::` and a function called `htmlspecialchars`, and you wonder if this is the language everyone warned you about.

**Most of what people warned you about has been fixed or removed from the language.** Today PHP is a typed, object-oriented, garbage-collected language with a package manager, a standard coding style, two widely used static analysers and a yearly release at the end of November. The part you will most need to learn is its runtime model, which probably differs from the ones you have used.

## What was true

PHP started in 1995 as a set of templates with a bit of logic in them. For its first decade it was very permissive. Variables appeared out of nowhere, `"abc" == 0` was true, errors were printed to the page and execution continued, database queries were built by string concatenation, and the standard library was assembled one function at a time by whoever needed it that week, which is why `strpos` sits next to `str_replace` and `array_key_exists` sits next to `in_array`.

A whole generation learned to program on that PHP, wrote a great deal of it, and much of it still runs. The jokes are about that PHP.

## What changed

In PHP 7 (2015), the core developers doubled performance and added scalar type declarations. In the PHP 8 series (from 2020), they added union types, `match`, named arguments, attributes, enums, `readonly`, first-class callables and a JIT compiler, then property hooks and asymmetric visibility in 8.4, and a pipe operator in 8.5. They fixed the comparison rules, dynamic properties were deprecated, the old `mysql_*` functions were removed, and the interpreter now throws a `TypeError` where it used to guess.

<img src="images/ch00-two-phps.png" alt="Two elephants side by side: on the left an old dusty one with patches, sitting on a pile of tangled spaghetti code; on the right a sleek modern one with a bow tie standing on neat labelled boxes" width="560">

Around the language, the community built Composer, the package manager every project uses; the PHP-FIG standards, so that libraries from different authors fit together; PHPUnit and Pest for testing; PHPStan and Psalm, two static analysers that give you most of what a compiler would; and Rector, which rewrites old code to new syntax. Since 2021 the PHP Foundation has employed core developers, so the language no longer depends only on volunteers.

## What still bites

Some problems remain. Strings are byte sequences, so `strlen('é')` is 2 and you want the `mb_` functions for text. The standard library still has its inconsistent names and argument orders. `==` still coerces, though far less wildly than before. Strict typing is a per-file switch you must turn on. Arrays copy when you assign them. There are no generics in the language itself. There is a way to work around each of these, and I explain it in the chapter where you will meet the problem.

## One request, one run

**A PHP web request starts with nothing, runs your code top to bottom, sends its answer, and throws everything away.** There is no shared memory between requests, no application object that stays alive, no event loop and no threads.

If you come from Node, Java, Go or an ASGI Python server, this is the single largest difference, and most PHP idioms follow from it: why there is no connection pool by default, why "global state" is a per-request thing, why a crash affects one visitor, why scaling is a matter of adding processes, why OPcache exists, and why long-running PHP servers like FrankenPHP or RoadRunner are a topic in their own right. [How PHP Runs](ch01-how-php-runs.md) covers it, and I would not skip that chapter.

## How to read this book

You can read each chapter on its own. If you are in a hurry, read the bold sentences for the main differences between PHP and what you already know, and the code blocks for the syntax. Read the rest when a detail matters to you.

I compare PHP with Python, JavaScript, Java and a few other languages. Skip the comparisons for languages you do not know, since you will not need them to follow the rest.

Every example runs on a bare PHP install with `php file.php`. I use no framework and no library, so that you only have PHP to learn. Install PHP first: your package manager has it, php.net lists official builds, and the official Docker image is `php:8.5-cli`. Then keep a terminal open and run what you read.

Three chapters serve a particular reader. [Returning to PHP After Years Away](ch14-returning-developer.md) maps old habits to modern practice, for developers returning to the language. [Coming from Python, JavaScript, or Java](appendix-01-cheat-sheet.md) is a lookup table. [PHP 8.0 to 8.5 at a Glance](appendix-02-versions.md) tells you what your project's PHP version can do.

In two to three hours, you should be able to read the codebase you opened.
