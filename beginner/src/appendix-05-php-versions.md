# E - PHP Versions and Backward Compatibility

## Release cadence

PHP ships a new minor version roughly once a year. Each version gets about two years of active support (bug fixes and security patches), followed by two more years of security-only support. After that, it no longer receives security patches, so do not use it in production.

Check what you're running:

```console
$ php -v
PHP 8.3.0 (cli) (built: ...)
```

Or from inside a running script:

```php
<?php

echo phpversion(); // "8.3.0"
```

## A short history

PHP 7 had a rewritten engine, roughly twice as fast as PHP 5, and added scalar type declarations. The PHP 8 versions added many language features: the JIT compiler, union types, enums, attributes, named arguments, the nullsafe operator, constructor promotion, `match`. Many features used in this book (enums in [Chapter 6](ch06-00-enums.md), attributes in [Chapter 20](ch20-04-attributes.md), and constructor promotion in [Chapter 5](ch05-03-methods.md)) didn't exist before PHP 8, which is why you need PHP 8.1 or later.

## Declare a minimum version

Write the version your code needs in `composer.json`:

```json
{
    "require": {
        "php": ">=8.1"
    }
}
```

Without this line, someone can install your package on an older version of PHP, and only get an error when they run it.

## Upgrading

Code written for PHP 8.0 usually runs on PHP 8.3 with few changes. Before a feature is removed, PHP shows a deprecation message for at least one version, so you have time to update your code. Upgrade regularly, so that you keep receiving security patches.
