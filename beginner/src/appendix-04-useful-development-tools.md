# D - Useful Development Tools

This appendix lists the development tools mentioned in the book, and a few others, with what you can use each one for.

## Composer

Covered from [Chapter 7](ch07-01-hello-composer.md) onward, and again in depth in [Chapter 16](ch16-00-more-about-composer.md). Use it to install packages and to load your classes.

## PHPUnit

Covered in [Chapter 12](ch12-00-testing.md). Use it to write and run tests.

## PHPStan and Psalm

Use these static analysis tools to find mistakes in your code without running it: a call to a method that doesn't exist, a `null` where the type does not allow it, or a function that does not return the declared type. They also read docblocks, so you can check that an array only contains `User` objects, as explained in [Chapter 11](ch11-03-generic-style-code.md).

Install one of them with Composer at the start of a project:

```console
$ composer require --dev phpstan/phpstan
$ vendor/bin/phpstan analyse src
```

## PHP-CS-Fixer and PHP_CodeSniffer

Use one of these to give all your code the same formatting. Both can check your code against PSR-12, a style guide used by many PHP projects, and fix most of the differences automatically.

```console
$ vendor/bin/php-cs-fixer fix src
```

You can run it from your editor, or before each commit.

## Xdebug

Use it to pause a script at a breakpoint, look at every variable, and run the code line by line from your editor. You can also use it to find out where a slow request spends its time. Covered in [Chapter 13](ch13-02-xdebug.md).

## Editors and IDEs

You can write PHP in any editor. Two common choices are:

**PhpStorm**: an IDE for PHP, with refactoring, navigation, and static analysis included. It is a commercial product, free for students and open source maintainers.

**VS Code**, with the PHP extensions (Intelephense or the official PHP extension pack): a free, general-purpose editor. You have to install the extensions yourself.

Choose one and take the time to configure it.
