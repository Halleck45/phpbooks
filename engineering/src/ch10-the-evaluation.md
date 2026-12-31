# The Evaluation

**The figures in this book will have changed by the time you read it, so this chapter gives you the commands and pages to check them yourself.** You do not need to check everything: choose the figures that matter for your decision.

<img src="images/ch10-evaluation.png" alt="At a kitchen table, a person types on a laptop while an elephant beside them holds a printed checklist and ticks the third box, comparing the sheet with the screen." width="560">

## Your own installation

Start with the PHP installation that you would deploy on. This script reports the PHP version, whether opcache is loaded, and whether the JIT is enabled, all explained in [The Runtime](ch02-runtime.md):

```php
<?php

declare(strict_types=1);

function reportRuntimeStatus(): array
{
    return [
        'php_version' => PHP_VERSION,
        'sapi' => PHP_SAPI,
        'opcache_loaded' => extension_loaded('Zend OPcache'),
        'jit_enabled' => function_exists('opcache_get_status')
            && (opcache_get_status(false)['jit']['on'] ?? false),
    ];
}

foreach (reportRuntimeStatus() as $fact => $value) {
    printf("%-15s %s\n", $fact, var_export($value, true));
}
```

Save it as `status.php` and run it with `php status.php` on each environment you are evaluating, including the ones a vendor offers you. PHP can have a different configuration on the command line and behind a web server, so also open the script in a browser on the server you want to check.

## The checks from each chapter

Here are the pages and commands from the "What to verify yourself" sections:

```bash
# Chapter 1 and 8: current adoption and version fragmentation
# https://w3techs.com/technologies/details/pl-php

# Chapter 2: your own install's runtime state
php -v
php -i | grep -i opcache

# Chapter 3: professional developer adoption by language
# https://survey.stackoverflow.co (current year's technology results)

# Chapter 4: CPU-bound benchmarks, still actively maintained
# https://benchmarksgame-team.pages.debian.net/benchmarksgame/

# Chapter 6: the PHP core's own contributor activity
# https://github.com/php/php-src

# Chapter 7: live package, version, and install counts
# https://packagist.org/statistics

# Chapter 8: the current support window for your PHP version
# https://php.net/supported-versions.php
```

You do not need an account or any special access for these checks.

## Checking a vendor's claim

When a vendor or a colleague gives you a number about performance, security, or adoption, ask three questions:

1. Where does the number come from? Look for the original source, not a summary.
2. What did they measure, and is it what you need to know? For example, in [Performance](ch04-performance.md), the gain on numeric code tells you little about a web application.
3. What are the limits of the data, according to the source itself?

## Examples from this book

You can ask the same questions about my own sources. In [Who Maintains It](ch06-who-maintains-it.md), I cite a JetBrains survey, and JetBrains warns that its results may be skewed toward its own users. In [Performance](ch04-performance.md), I explain that the TechEmpower benchmark has stopped, and since when. In [Governance and Versions](ch08-governance-and-versions.md), I leave out the amounts received by the PHP Foundation, because I only found them in a secondary source. In [Sources](appendix-01-sources.md), the entries marked "pending direct verification" are the ones I could not check on the original page.

> **The limit.** The results of these checks also go out of date. Write down the date when you run them, and run them again if your decision takes several months.

**What to verify yourself.** Choose the figure in this book that matters most for your decision, and check its source before you act on it.

[Sources](appendix-01-sources.md) lists the origin of every figure, chapter by chapter.
