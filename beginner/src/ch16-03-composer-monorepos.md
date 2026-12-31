# Composer Path Repositories and Monorepos

Sometimes you develop two related packages at the same time, before either is published, and you want to use the changes of one in the other right away. **You can do this with a path repository.**

## Two packages on your machine

Say you split `phpgrep` in two: a core library, `phpgrep/core`, and a CLI wrapper, `phpgrep/cli`, that depends on it. If you run `composer require phpgrep/core` in the CLI package, Composer does not find it, because it is not on Packagist. You do not want to publish unfinished code only to test it on your own machine.

## Pointing Composer at a local folder instead

**With a path repository, you tell Composer to look for a package in a folder on your disk.**

```json
{
    "repositories": [
        {
            "type": "path",
            "url": "../phpgrep-core"
        }
    ],
    "require": {
        "phpgrep/core": "*"
    }
}
```

With a layout like this:

```console
projects/
├── phpgrep-core/
│   └── composer.json     ("name": "phpgrep/core")
└── phpgrep-cli/
    └── composer.json     (the file above)
```

running `composer install` inside `phpgrep-cli` resolves `phpgrep/core` to `../phpgrep-core`. By default it does not copy the folder. It creates a *symlink* at `vendor/phpgrep/core` that points back at the real one.

<img src="images/ch16-path-symlink.png" alt="Two project folders side by side: inside phpgrep-cli, the vendor/phpgrep/core entry is a string tied to the real phpgrep-core folder next door, so both point at the same files" width="560">

When you edit a file in `phpgrep-core`, you can use the change in `phpgrep-cli` immediately, without running Composer. They are still two packages, each with its own `composer.json`, and you can publish them separately later.

Try it: inside `phpgrep-cli`, run `ls -l vendor/phpgrep` and read the arrow `ls` draws next to `core`. That arrow is the symlink.

## Monorepos

Put several related packages in one Git repository, each with its own `composer.json`, with path repositories pointing at each other's subfolders, and you have a *monorepo*. **Composer has no special mode for monorepos**: you only need these path repositories.

Some teams keep all their packages in one repository. Others move a package to its own repository when they want to publish it on Packagist.
