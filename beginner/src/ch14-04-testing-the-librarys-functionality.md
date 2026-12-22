# Adding Functionality with Test-Driven Development

You can now call `search()` and `GrepOptions` from a PHPUnit test, as in [Chapter 12](ch12-00-testing.md). In this section, you add a feature, case-insensitive search, and you write the test first.

Set up PHPUnit the same way you did there:

```console
$ composer require --dev phpunit/phpunit
```

## Red: write a test that fails

Back to `fruits.txt`:

```text
Apple pie recipe
apple sauce for the win
Banana bread is better
cherry clafoutis
```

Searching for `apple` finds only the lowercase line, because `str_contains()` is case-sensitive. Write a test for the behavior you want instead: **a `GrepOptions` with case-insensitivity turned on should match both `"Apple pie recipe"` and `"apple sauce for the win"`.**

```php,norun
<?php
// tests/SearchTest.php
declare(strict_types=1);

use PHPUnit\Framework\TestCase;

require_once __DIR__ . '/../src/GrepOptions.php';
require_once __DIR__ . '/../src/FileNotFoundException.php';
require_once __DIR__ . '/../src/search.php';

final class SearchTest extends TestCase
{
    private string $fixture;

    protected function setUp(): void
    {
        $this->fixture = tempnam(sys_get_temp_dir(), 'phpgrep');
        file_put_contents(
            $this->fixture,
            "Apple pie recipe\napple sauce for the win\nBanana bread is better\ncherry clafoutis\n"
        );
    }

    protected function tearDown(): void
    {
        unlink($this->fixture);
    }

    public function testSearchCanIgnoreCase(): void
    {
        $options = new GrepOptions(
            query: 'apple',
            filename: $this->fixture,
            ignoreCase: true,
        );

        $this->assertSame(
            ['Apple pie recipe', 'apple sauce for the win'],
            search($options)
        );
    }
}
```

`setUp()` and `tearDown()` are PHPUnit hooks that run before and after *every* test method in the class. Here they build a fresh temporary file per test and delete it afterward, so each test starts from the same file.

Run it:

```console
$ vendor/bin/phpunit tests
PHPUnit 10.5.0 by Sebastian Bergmann and contributors.

E                                                                   1 / 1 (100%)

Time: 00:00.014, Memory: 6.00 MB

1) SearchTest::testSearchCanIgnoreCase
Error: Unknown named parameter $ignoreCase
```

The test fails because `GrepOptions` has no `ignoreCase` property yet. In test-driven development, you work in this order: **write the test for the behavior you want before the code exists, check that it fails, then write the code that makes it pass.**

<img src="images/ch14-red-green.png" alt="The test-driven development loop: write a failing test (red light), write just enough code to make it pass (green light), tidy the code, and around again" width="480">

## Green: make it pass

First, give `GrepOptions` the property the test asks for:

```php
<?php
// src/GrepOptions.php
declare(strict_types=1);

final class GrepOptions
{
    public function __construct(
        public readonly string $query,
        public readonly string $filename,
        public readonly bool $ignoreCase,
    ) {
    }

    public static function fromArgv(array $argv): self
    {
        return new self(
            query: $argv[1],
            filename: $argv[2],
            ignoreCase: false,
        );
    }
}
```

`fromArgv()` passes a hardcoded `false` for now. Letting the user control it is the next section's job. Then use the property in `search()`:

```php,norun
<?php
// src/search.php
declare(strict_types=1);

require_once __DIR__ . '/FileNotFoundException.php';

function search(GrepOptions $options): array
{
    if (!is_readable($options->filename)) {
        throw new FileNotFoundException("Cannot read file: {$options->filename}");
    }

    $lines = file($options->filename, FILE_IGNORE_NEW_LINES);
    $query = $options->ignoreCase ? strtolower($options->query) : $options->query;

    $matches = [];
    foreach ($lines as $line) {
        $haystack = $options->ignoreCase ? strtolower($line) : $line;
        if (str_contains($haystack, $query)) {
            $matches[] = $line;
        }
    }

    return $matches;
}
```

When `ignoreCase` is on, both the query and the line are lowercased for the *comparison*. **`$matches` still receives the original `$line`**, so the output keeps its capital letters.

```console
$ vendor/bin/phpunit tests
PHPUnit 10.5.0 by Sebastian Bergmann and contributors.

.                                                                   1 / 1 (100%)

Time: 00:00.013, Memory: 6.00 MB

OK (1 test, 1 assertion)
```

The test passes. The usual next step is to refactor, but there is not much to improve here yet. Add one more test, for the behavior you did *not* want to change:

```php,norun
<?php

public function testSearchIsCaseSensitiveByDefault(): void
{
    $options = new GrepOptions(
        query: 'apple',
        filename: $this->fixture,
        ignoreCase: false,
    );

    $this->assertSame(['apple sauce for the win'], search($options));
}
```

It passes at once. The first test checks the new feature, and the second checks that the default search still works as before.
