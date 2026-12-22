# Where to Go from Here

**To keep up with PHP, follow the manual, the RFC wiki, the PHP Foundation and the PHP-FIG, and read the documentation of the framework you use.**

## The manual

[php.net](https://www.php.net/) is the reference. Every function has a page with its signature, its changelog by version, and examples that run. The user-contributed notes under each page vary in quality. Bookmark the migration guides, one per version ([php.net/manual/en/migration85.php](https://www.php.net/manual/en/migration85.php) and its siblings): they list every deprecation and every new feature, so read the one for your project's next version before you upgrade.

## The RFC wiki

Every change to the language goes through a public proposal, a discussion on the internals mailing list, and a vote by the core developers. The proposals live at [wiki.php.net/rfc](https://wiki.php.net/rfc), accepted, declined, and in progress. **Read the accepted RFCs for a version to learn why each change was made**, with the alternatives that were rejected and the arguments against. When a feature looks odd, its RFC usually explains the constraint that made it so.

## The Foundation and the FIG

The [PHP Foundation](https://thephp.foundation/) funds the core developers who maintain the interpreter and shepherds the language's direction. Its blog reports on releases and on what is being worked on. The [PHP-FIG](https://www.php-fig.org/) (Framework Interoperability Group) publishes the PSRs and the PER Coding Style, the interfaces and conventions that let libraries from different authors work together. When a codebase mentions PSR-something, the FIG site has the two-page spec.

## The framework your project uses

Most PHP projects sit on a framework, and you should learn it from its own documentation. Full-stack frameworks: CakePHP, Laminas, Laravel, Symfony, Yii. Micro-frameworks built around PSR-15 middleware: Mezzio, Slim. Content platforms with their own conventions: Drupal, Joomla, TYPO3, WordPress.

**When you read framework code, separate what belongs to the language from what belongs to the framework.** A `readonly` promoted constructor, an enum in a `match` or a `?->` chain is PHP, and works the same in every project. A facade, a service container binding or a magic `__call` that routes to a query builder belongs to the framework, so look it up in the framework's documentation.

## Learning from the basics

This book skipped the basics on purpose. If you want the ground-up version, with a small game, a command line tool and a web application built from nothing, the companion volume, [*The PHP Book*](https://thephpbook.readthedocs.io/), covers all of that more slowly. It is published from the same repository as this one.

PHP also has user groups and conferences in many countries, where you can meet people who have worked on problems like yours.

## Back to your codebase

At the start of this book, you had opened a codebase and seen `$this->` and `::` and a runtime model you did not recognise. **You now know how PHP runs, how its types work, how to package code, and what may surprise you**, so go back and read it.
