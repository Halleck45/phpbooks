# Publishing a Package to Packagist

When you ran `composer require nunomaduro/termwind` in [Chapter 7](ch07-01-hello-composer.md), Composer looked for the package on [Packagist](https://packagist.org/), the public registry it uses by default. **You can publish your own packages there, for free, from a public Git repository.**

## What a publishable `composer.json` needs

Four things, at minimum:

```json
{
    "name": "yourname/phpgrep",
    "description": "A small line-searching CLI tool, built as a learning project.",
    "license": "MIT",
    "require": {
        "php": ">=8.1"
    },
    "autoload": {
        "psr-4": {
            "PhpGrep\\": "src/"
        }
    }
}
```

`"name"` has the form `vendor/package`, all lowercase, words separated by hyphens. The vendor part is usually your GitHub username or organization. `"description"` and `"license"` are what visitors read on your Packagist page. **Without a license, nobody knows under which terms they may legally use your code.** `"MIT"` is a common choice that lets people do almost anything with it.

## Submitting your repository

**You do not upload your code to Packagist. Packagist reads it from your Git repository**, on GitHub for example, and only stores information about it.

<img src="images/ch16-packagist-directory.png" alt="Packagist drawn as a phone book: a page lists a package name and points to a Git repository elsewhere, and a developer's terminal running composer require follows that pointer to the repository" width="560">

To publish a package, push a `composer.json` like the one above to a public Git repository. Sign in on [packagist.org](https://packagist.org/), click "Submit", and paste your repository's URL. Packagist then reads your `composer.json`, and lists the package under the `"name"` you gave it. With GitHub, it can also set up a webhook, so that it is notified each time you push.

## Versions come from Git tags

To publish a version such as `1.2.0`, you create a Git tag, named after [semantic versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.

```console
$ git tag v1.0.0
$ git push origin v1.0.0
```

**Once you have pushed the tag, Packagist adds `1.0.0` to the list of versions**, and anyone can install it.

<img src="images/ch16-semver-tags.png" alt="A Git history drawn as a line of commits with three flags planted on it, v1.0.0, v1.0.1 and v1.1.0, and Packagist's version list mirroring the flags" width="560">

Increase the patch number for a fix, the minor number for a new feature, and the major number when you change something that could break your users' code. If you follow these rules, your users can write `^1.0` in their `composer.json` and get your updates safely.
