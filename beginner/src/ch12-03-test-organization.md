# Test Organization

You can put your tests in any folder, but a convention makes them easy to find. **In PHP projects, a `tests/` directory usually mirrors `src/`, with one test class per class, named after the class plus `Test`.**

```text
src/
    Rectangle.php
    GrepOptions.php
tests/
    RectangleTest.php
    GrepOptionsTest.php
```

<img src="images/ch12-mirror-tree.png" alt="Two folder trees facing each other like a reflection: each file in src has a twin in tests with the same name and a Test suffix" width="560">

`src/Rectangle.php` gets `tests/RectangleTest.php`. `src/Http/Client.php` would get `tests/Http/ClientTest.php`. Composer's PSR-4 autoloading, from [Chapter 7](ch07-00-namespaces-and-composer.md), usually maps a `Tests\` namespace onto `tests/` the same way it maps your application namespace onto `src/`.

## Unit tests vs. integration tests

**A unit test exercises one class or function alone, with nothing outside it involved**: no database, no filesystem, no network. `RectangleTest` is one. Unit tests are fast, often thousands in a few seconds, so you can run them after every change.

**An integration test checks that several pieces work together**: your code talking to a real database, a real file on disk, a real HTTP call to another service. With it, you find bugs that a unit test cannot show, when two pieces each work on their own but not together. These tests are much slower, and they sometimes fail for reasons outside your code, such as a network problem.

<img src="images/ch12-unit-vs-integration.png" alt="On the left, a single gear tested alone on a workbench with a fast stopwatch; on the right, several gears meshed with a database and a file, with a slower stopwatch" width="600">

```php,norun
<?php

use PHPUnit\Framework\TestCase;

final class FindMatchingLinesIntegrationTest extends TestCase
{
    public function testFindsLinesInARealFile(): void
    {
        $path = tempnam(sys_get_temp_dir(), 'lines');
        file_put_contents($path, "apple\nbanana\ncherry\n");

        $lines = findMatchingLines($path, 'banana');

        $this->assertSame(['banana'], $lines);

        unlink($path);
    }
}
```

You write it like any other test. It is an integration test because it creates a temporary file on the real filesystem, and deletes it at the end.

## Separating the two

Most projects keep both kinds in the same `tests/` tree and separate them by directory (`tests/Unit/` and `tests/Integration/`) or by group (the `#[Group('integration')]` attribute from the previous section). You then run the unit tests constantly while you work, and the integration tests before each commit. You need both: unit tests check each piece on its own, and integration tests check that the pieces work together.
