# Customizing Autoload and Scripts

So far, you have used `composer.json` to list dependencies and to map a namespace to a folder. This section covers two more entries.

## Scripts: shortcuts for commands you run constantly

In a project, you often run the same commands, such as the tests or a code checker, each with its own options. **You can give each of them a short name, in the `"scripts"` section of `composer.json`:**

```json
{
    "name": "you/phpgrep",
    "require": {},
    "require-dev": {
        "phpunit/phpunit": "^11.0"
    },
    "scripts": {
        "test": "phpunit",
        "check": "phpstan analyse src"
    }
}
```

Run either one with `composer run`, or, when the name does not collide with a built-in Composer command, with `composer` followed directly by the name:

```console
$ composer test
$ composer check
```

This is most useful in a team. **Everyone runs `composer test`, and if you change the tool or its options, you only change them in `composer.json`.**

<img src="images/ch16-script-signpost.png" alt="A signpost reading composer test, and behind it a curtain hiding the real command with its tool and flags: the team only sees the sign, the command behind it can change" width="520">

An entry can also be a list of commands, run in order:

```json
{
    "scripts": {
        "check": [
            "phpstan analyse src",
            "phpunit"
        ]
    }
}
```

Try it: `composer run --list` prints every script a project defines. Run it when you start working on a project you do not know.

## `"files"` autoloading, for functions

With PSR-4, from [Chapter 7](ch07-06-psr4.md), Composer finds a file from the name of a class. This does not work for a file that only contains functions. **List such files under `"files"`, and Composer's autoloader loads them every time:**

```json
{
    "autoload": {
        "psr-4": {
            "PhpGrep\\": "src/"
        },
        "files": [
            "src/helpers.php"
        ]
    }
}
```

Everything defined at the top level of `src/helpers.php`, functions and constants, becomes available everywhere in the project as soon as `vendor/autoload.php` is included.

<img src="images/ch16-psr4-vs-files.png" alt="Two ways of loading code: on the left a librarian fetches one class file from a shelf only when it is asked for, on the right a stack of helper files sits open on the desk at all times" width="560">

PHP loads a PSR-4 class only when your code uses it, but it loads these files on every request, even if you do not need them. Keep the list short, and put the rest of your code in classes.

After editing `"autoload"` by hand, run `composer dump-autoload` to generate the autoloader again. `composer install` and `composer require` do it for you.
