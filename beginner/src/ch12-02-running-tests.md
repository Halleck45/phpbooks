# Controlling How Tests Are Run

`vendor/bin/phpunit tests` runs all your tests. With five hundred tests, you do not want to wait for all of them after each change. **You can run only some of the tests, and write your usual options in a configuration file.**

## Filtering by name

**`--filter` runs only the tests whose name matches a pattern:**

```console
$ vendor/bin/phpunit --filter testAreaOfARectangle tests
```

The pattern is a regular expression matched against the method name, so `--filter Area` catches `testAreaOfARectangle` and anything else with "Area" in it. Use it while you work on one feature, and run the other tests later.

<img src="images/ch12-filter-funnel.png" alt="A pile of test files poured into a funnel labeled filter and group, with only two tests coming out at the bottom onto a terminal" width="520">

## Grouping tests

You can also put tests in a group, with an attribute:

```php,norun
<?php

use PHPUnit\Framework\Attributes\Group;
use PHPUnit\Framework\TestCase;

final class RectangleTest extends TestCase
{
    #[Group('geometry')]
    public function testAreaOfARectangle(): void
    {
        $rectangle = new Rectangle(8.0, 7.0);

        $this->assertSame(56.0, $rectangle->area());
    }
}
```

Then run just that group:

```console
$ vendor/bin/phpunit --group geometry tests
```

This is useful for slow tests. **Mark slow tests (database, filesystem, network) with `#[Group('slow')]` and skip them with `--exclude-group slow` while you work.** Run all of them before you share your changes.

## `phpunit.xml`

To avoid typing the same options every time, write them in a `phpunit.xml` file at the project root. PHPUnit reads it automatically:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<phpunit bootstrap="vendor/autoload.php"
         colors="true">
    <testsuites>
        <testsuite name="default">
            <directory>tests</directory>
        </testsuite>
    </testsuites>
</phpunit>
```

**`bootstrap` names the file PHPUnit loads before anything else**, almost always Composer's autoloader, so your tests can mention `Rectangle` without a manual `require`. **`testsuites` says where your tests are**: here, everything under `tests/`. You can now run:

```console
$ vendor/bin/phpunit
```

You can still add `--filter` and `--group`. If you would rather answer a few questions than write XML by hand, `vendor/bin/phpunit --generate-configuration` produces a starting version. Commit the file, so that everyone on the team runs the same tests with the same options.
