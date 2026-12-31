# Installing Global Tools with Composer

You may want to use a tool such as PHPStan, a static analyzer, or PHP-CS-Fixer, a code formatter, on all your projects. **With `composer global require`, you install a tool once for your whole machine.**

## `require --dev` vs. `global require`

You already know `require-dev`: a dependency needed only while developing, like PHPUnit, listed in the project's `composer.json` and installed into its `vendor/` folder:

```console
$ composer require --dev phpunit/phpunit
```

Do this for the tools that the project needs, such as its tests: everyone who runs `composer install` gets the same version. For a tool that only you use, on ten projects, you would have to install it ten times.

<img src="images/ch16-global-vs-project.png" alt="Before and after: a row of project folders each carrying its own copy of the same tool, then the same folders sharing one tool kept on a shelf outside all of them" width="600">

`composer global require` installs it once:

```console
$ composer global require phpstan/phpstan
```

Composer installs PHPStan in a global directory: usually `~/.config/composer` on Linux and `~/.composer` on macOS. Run `composer global config home` to see the exact path.

## Getting it on your `PATH`

Your shell cannot find the `phpstan` command yet. It is in a `vendor/bin` folder inside that global directory, and **your shell only looks in the folders listed in `PATH`**:

```console
$ export PATH="$HOME/.composer/vendor/bin:$PATH"
```

Put that line in your shell's startup file (`~/.zshrc`, `~/.bashrc`, or the equivalent) so every new terminal gets it, then check:

```console
$ phpstan --version
PHPStan - PHP Static Analysis Tool 1.11.5
```

If the command is not found, check the `PATH` line. The directory may be different on your system, or you may need to reload the startup file (`source ~/.zshrc`, or open a new terminal).

## Choosing between the two

**Use `require-dev` when everyone on the project needs the same version of the tool. Use `composer global require` for a personal tool.** You can do both: for example, install PHPStan in each project, and PHP-CS-Fixer globally to format your code while you edit.
