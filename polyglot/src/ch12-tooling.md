# Tests, Static Analysis, and Tooling

**A maintained PHP project runs four tools on every commit: a test runner, a static analyser, a code style fixer, and Composer's own audit.** None of them ship with the language. All of them install with one `composer require --dev` and run from `vendor/bin/`. If you have used pytest with mypy, or Jest with tsc and Prettier, you will recognise what each tool does.

This chapter names two tools for each job, because both are widely used and the project you just joined may have picked either.

## Tests

You will mostly meet two test runners. **PHPUnit is the xUnit-style runner every other PHP test tool builds on. Pest is a describe-and-it layer on top of PHPUnit's engine.** They share assertions, mocks, configuration and the coverage machinery; they differ in how a test reads.

The function under test:

```php
<?php
declare(strict_types=1);

namespace App;

function slugify(string $title): string
{
    $slug = strtolower(trim($title));
    $slug = preg_replace('/[^a-z0-9]+/', '-', $slug);

    return trim($slug, '-');
}
```

A namespaced function is not a class, so PSR-4 cannot find it: the file goes in a `files` entry of the `autoload` block in `composer.json`, and Composer requires it on every run.

The same test, PHPUnit first:

```php,norun
<?php
declare(strict_types=1);

namespace App\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use function App\slugify;

final class SlugifyTest extends TestCase
{
    #[Test]
    public function itLowercasesAndJoinsWithDashes(): void
    {
        self::assertSame('hello-world', slugify('Hello World'));
    }

    #[Test]
    #[DataProvider('edgeCases')]
    public function itHandlesEdgeCases(string $input, string $expected): void
    {
        self::assertSame($expected, slugify($input));
    }

    public static function edgeCases(): iterable
    {
        yield 'leading punctuation' => ['!!Hi', 'hi'];
        yield 'empty' => ['', ''];
        yield 'unicode is stripped' => ['café', 'caf'];
    }
}
```

Then Pest:

```php,norun
<?php
declare(strict_types=1);

use function App\slugify;

it('lowercases and joins with dashes', function () {
    expect(slugify('Hello World'))->toBe('hello-world');
});

it('handles edge cases', function (string $input, string $expected) {
    expect(slugify($input))->toBe($expected);
})->with([
    'leading punctuation' => ['!!Hi', 'hi'],
    'empty' => ['', ''],
    'unicode is stripped' => ['café', 'caf'],
]);
```

Run them with `vendor/bin/phpunit` or `vendor/bin/pest`. Configuration lives in `phpunit.xml` at the project root: which folders hold tests, whether to fail on warnings, which environment variables to set. Pest reads the same file.

PHPUnit has a few conventions: a test class ends in `Test` and extends `TestCase`, a test method carries the `#[Test]` attribute or starts with `test`, `setUp()` runs before each test, `self::assertSame()` is the strict assertion (there is an `assertEquals()`, and it juggles types the way `==` does, so prefer `assertSame()`), and `$this->createMock(SomeInterface::class)` returns a test double you configure with `->method('name')->willReturn($value)`.

For coverage, you need an extension that records which lines execute: Xdebug (with `xdebug.mode=coverage`) or PCOV, which only does coverage and is faster. Either way, `vendor/bin/phpunit --coverage-text` prints the report.

> The unicode test above documents a bug: `slugify('café')` drops the `é` instead of transliterating it. Fix the function later with `intl`'s `Transliterator`.

## Static analysis

PHP checks types at runtime, one call at a time. It will not tell you that a function three files away can return `null` and you never handle it. **PHPStan and Psalm do the type checks that a compiler does in other languages.** They read the whole codebase, follow every type through every call, and report what would fail before anything runs. Think mypy for Python, or the type checker inside TypeScript's `tsc`.

```php,norun
<?php
declare(strict_types=1);

function findUser(int $id): ?User
{
    return $id === 1 ? new User('Ada') : null;
}

echo findUser(2)->name;
```

PHP runs this and crashes on the second line with "Attempt to read property on null". Both analysers report it without running the code:

```text
Cannot access property $name on User|null.
```

Both tools have levels. PHPStan goes from 0 (obvious mistakes only) to 10 (every `mixed` must be narrowed). Psalm goes the other way, from 8 (lenient) to 1 (strict). On a new project, start at the strictest level your team accepts and stay there. On a legacy project, generate a baseline, a file listing every current error so that only new errors fail the build, then fix the listed errors over time.

A minimal `phpstan.neon`:

```yaml
parameters:
    level: 8
    paths:
        - src
        - tests
```

Both tools read docblocks for what the language cannot express: `@param list<int> $ids`, `@return array<string, User>`, and the `@template` generics that [Types](ch03-types.md) introduced. The runtime ignores these docblocks and the analyser enforces them.

<img src="images/ch12-analyser-xray.png" alt="A small elephant holding an x-ray screen over a stack of PHP files; through the screen, a dotted line follows a value from one file to another and ends at a red mark where a null reaches a method call" width="560">

## Code style

**PER Coding Style, published by the PHP-FIG, is the style guide.** It succeeded PSR-12, which succeeded PSR-2, and every framework and most libraries follow it: four spaces, braces on their own line for classes and functions, on the same line for control structures, one class per file. You do not have to learn it, because a tool applies it for you.

PHP-CS-Fixer rewrites files to match a rule set. PHP_CodeSniffer reports violations with `phpcs` and fixes what it can with `phpcbf`. Both accept PER as a one-line configuration. For PHP-CS-Fixer, `.php-cs-fixer.dist.php`:

```php,norun
<?php
declare(strict_types=1);

$finder = PhpCsFixer\Finder::create()->in([__DIR__ . '/src', __DIR__ . '/tests']);

return (new PhpCsFixer\Config())
    ->setRules(['@PER-CS' => true])
    ->setFinder($finder);
```

For PHP_CodeSniffer, `phpcs.xml`:

```xml
<?xml version="1.0"?>
<ruleset name="project">
    <rule ref="PSR12"/>
    <file>src</file>
    <file>tests</file>
</ruleset>
```

Pick one and run it in CI, so you do not have to discuss brace placement in code review.

## Upgrades

**Rector rewrites your code to a newer PHP version, or to a newer version of a framework, automatically.** It has rules for many changes: `Foo $x = null` must become `?Foo $x = null`, a `switch` that returns a value can become a `match`, and a constructor that only assigns properties can use promotion. Give it a target version and it does the mechanical part of a migration:

```php,norun
<?php
declare(strict_types=1);

use Rector\Config\RectorConfig;
use Rector\ValueObject\PhpVersion;

return RectorConfig::configure()
    ->withPaths([__DIR__ . '/src', __DIR__ . '/tests'])
    ->withPhpVersion(PhpVersion::PHP_84)
    ->withPreparedSets(deadCode: true, codeQuality: true);
```

`vendor/bin/rector --dry-run` shows the diff. Without the flag it applies it. Many of the changes listed in [Returning to PHP After Years Away](ch14-returning-developer.md) can be done with Rector.

## Debugging

`var_dump($value)` prints a value with its type and lets the script continue. For a quick check, write `var_dump($value); exit;`. Frameworks add a nicer `dump()` and `dd()` (dump and die), but the language one works everywhere.

**For step debugging, use Xdebug.** Install the extension, set `xdebug.mode=debug` in `php.ini`, and your editor stops on breakpoints, shows the stack and lets you inspect variables, in web requests and in CLI scripts alike. It is a development-only extension: it slows everything down, so production builds leave it out, and when you need speed locally, `php -d xdebug.mode=off script.php` turns it off for one run.

Editors: PhpStorm has the language built in. VS Code needs a PHP extension. Both read the same docblocks the analysers do, so the generics you write for PHPStan or Psalm also drive autocomplete.

## Tying it together

With Composer scripts, developers run the same commands whichever tools the project uses. In `composer.json`:

```json
{
    "scripts": {
        "test": "phpunit",
        "lint": "php-cs-fixer fix --dry-run --diff",
        "lint:fix": "php-cs-fixer fix",
        "analyse": "phpstan analyse",
        "check": ["@lint", "@analyse", "@test"]
    }
}
```

`composer check` runs the three. Composer puts `vendor/bin` on the path for scripts, so tool names need no prefix. A new team member reads `composer.json` and knows how the project is checked without opening a README.

CI runs the same commands, on every PHP version the project supports (the `php` constraint in `composer.json` says which), plus `composer audit`, which checks the lock file against the known vulnerability database and fails on a hit. `composer outdated` lists what has newer releases; a dependency update bot can open the pull requests for you.

For a local runtime, `php -S localhost:8000 -t public` serves the project as [A Web Request, Without a Framework](ch11-web-request.md) showed, and the official `php:8.5-cli` Docker image gives everyone the same interpreter. Any `php.ini` setting can be overridden for one command with `php -d memory_limit=1G`. PHP does not read `.env` files on its own; several packages parse them into the environment.

## The trap

The first mistake is writing tests that hit the database by default. They pass on the author's machine and take minutes in CI, and people stop running them. Test the function, pass the dependency through the constructor, and keep the integration tests in their own folder with their own `phpunit.xml` test suite so you choose when to run them.

The second is adding static analysis late. If you first run PHPStan on a two-year-old codebase, you may get thousands of errors at once and a baseline that nobody finds time to reduce. Add the analyser to the first commit, at the highest level that passes, and raise it when it does.

If you come from Node or Go, you may also be looking for async: see [Concurrency and Performance](ch13-concurrency-and-performance.md).
