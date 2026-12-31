# Extending Composer with Scripts and Plugins

You run scripts such as `composer test` and `composer check` yourself. **Composer can also run a script automatically, for example after each `composer install`.**

## Lifecycle events

Composer has a name for each stage of its work, called an event: before and after an install, before and after an update, and a few more. If you use one of these names for a script, Composer runs it at that stage:

```json
{
    "scripts": {
        "post-install-cmd": "@php artisan-like-thing:setup",
        "post-update-cmd": [
            "@php bin/generate-config.php"
        ]
    }
}
```

<img src="images/ch16-lifecycle-hook.png" alt="A timeline of composer install: packages are downloaded, then a bell marked post-install-cmd rings and a script runs on its own, without anyone typing a command" width="600">

Composer runs `post-install-cmd` after every `composer install`, so a new colleague does not have to read about an extra step in the README. It runs `post-update-cmd` after `composer update`. You can use them to generate a config file, or to print a reminder about an environment variable to set. There are other events, for example before a package is installed or removed.

> [!TIP]
> The `@php` prefix runs the script with the same PHP binary Composer itself is running under. This matters if you have several PHP versions on your machine.

## Plugins

If you need more than running a command, for example to add a new Composer command or to change how packages are installed, you can write a plugin. **A plugin is a Composer package that uses Composer's own classes, and you install it like any other dependency.**

This book does not cover how to write one: see the [official Composer documentation](https://getcomposer.org/doc/articles/plugins.md).
