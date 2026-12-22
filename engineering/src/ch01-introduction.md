# The Reputation

You have probably heard that PHP is an old, badly designed language, written by people who never learned to program properly. **That reputation dates from the 2000s, and there were good reasons for it, but the language has changed since.** In this chapter, I explain where the reputation comes from, what has changed, and what is still true.

First, PHP is still very widely used. As of 2026-09-17, it runs **69.9 percent of all websites whose server-side language is known**, according to W3Techs, which recalculates this figure continuously from a crawl of live websites. The number changes from week to week (71.8 percent in March 2026, 70.2 percent on 3 September 2026), so it will be slightly different when you read this.

Because so many people have written PHP over three decades, under every level of time pressure and skill, there is also a lot of bad PHP code. In the era of phpBB and osCommerce, PHP developers had no dependency manager and no standard way to test their code. The criticism of that code was accurate, and some of it is still running in production today: see [Governance and Versions](ch08-governance-and-versions.md).

It was common to write the database query, the business logic, and the HTML output in one file. You could not declare that a function expected an integer and refuse a string that looked like one. To use a third-party library, you downloaded a zip file and hoped that its file paths did not conflict with yours. Each library author also organized their code in their own way, so it was hard to use two libraries together.

Each of these problems now has a solution. In the language, you can declare types for parameters and return values, including union and intersection types, and use `declare(strict_types=1)` to turn off automatic conversion between scalar types in a file: see [The Runtime](ch02-runtime.md). You install libraries with a dependency manager, from a public package registry: see [Cost](ch07-cost.md). Framework and library authors agreed on shared standards, called PSRs, for autoloading, logging, and HTTP messages, so that you can combine their libraries. With static analysis tools such as PHPStan and Psalm, you can check before deploying that a function always returns the type it declares.

The old code has not disappeared. When you evaluate a PHP application, assess the current language and the code in front of you separately.

Many PHP applications are now built on a full-stack framework, such as CakePHP, Laminas, Laravel, Symfony, or Yii, each with its own conventions for structure, routing, and testing. I list them in alphabetical order and do not recommend one over another.

<div class="chart">

<img src="images/ch01-reputation.png" alt="A person holds up an old curling photograph of a scruffy elephant tangled in cables, and compares it with the same elephant standing in front of them today, tidy, beside a closed toolbox and a neat stack of sheets." width="560">

</div>

> **The limit.** Part of the reputation is still deserved. More than a third of PHP websites run versions that no longer receive security fixes, and you may inherit a codebase as unstructured as the reputation suggests. In [Where PHP Is the Wrong Choice](ch09-wrong-choice.md), I cover the risk of taking over such an application.

Each of the following chapters starts with a question you may ask when evaluating PHP, and a short answer with its evidence. Each one also includes a limit, where PHP falls short, and ends with something you can check yourself in an afternoon: a command to run, a public page to open, or a benchmark to rerun. The questions are how PHP runs your code, who uses it, how fast it is, how it scales, who maintains it, what it costs, how it is governed, and when you should choose something else.

**What to verify yourself.** Open [w3techs.com/technologies/details/pl-php](https://w3techs.com/technologies/details/pl-php) and compare the current percentage with the one printed above. Then read the figures on old versions in [Governance and Versions](ch08-governance-and-versions.md), and ask which version is used by the vendor or codebase you are evaluating.

[The Runtime](ch02-runtime.md) explains how PHP runs your code.
