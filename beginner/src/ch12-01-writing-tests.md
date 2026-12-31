# How to Write Tests with PHPUnit

Start a fresh project, as in [Chapter 7](ch07-01-hello-composer.md):

```console
$ composer init --no-interaction
$ composer require --dev phpunit/phpunit
```

**Use the `--dev` flag for a tool that you only need while you build the project.** On your production server, you can then install the other packages without it.

## The code under test

Here is a small class worth testing, the kind you have been writing since [Chapter 5](ch05-00-classes.md):

```php
<?php
// src/Rectangle.php

declare(strict_types=1);

final class Rectangle
{
    public function __construct(
        private readonly float $width,
        private readonly float $height,
    ) {
    }

    public function area(): float
    {
        return $this->width * $this->height;
    }

    public function isSquare(): bool
    {
        return $this->width === $this->height;
    }
}
```

It has two readonly properties and two methods. You will write tests to check that the methods return the right values.

## Your first test

**A test is a class that extends PHPUnit's `TestCase`, with methods whose names start with `test`.** Each method sets up a situation, then checks the result:

```php,norun
<?php
// tests/RectangleTest.php

declare(strict_types=1);

use PHPUnit\Framework\TestCase;

final class RectangleTest extends TestCase
{
    public function testAreaOfARectangle(): void
    {
        $rectangle = new Rectangle(8.0, 7.0);

        $this->assertEquals(56.0, $rectangle->area());
    }
}
```

This test builds a rectangle 8 by 7, then checks that its area is 56. **`assertEquals(expected, actual)` compares the two values.** If they differ, the test fails and PHPUnit shows you both. Run it:

```console
$ vendor/bin/phpunit tests
PHPUnit 10.5.0 by Sebastian Bergmann and contributors.

.                                                                   1 / 1 (100%)

Time: 00:00.012, Memory: 6.00 MB

OK (1 test, 1 assertion)
```

PHPUnit prints one dot for each test that passes.

Try it: change `56.0` to `57.0` and run again. The dot becomes an `F`, and PHPUnit tells you which test failed, with the value it expected and the value it got.

<img src="images/ch12-test-scale.png" alt="A balance scale with the expected value 56 on one pan and the rectangle's computed area on the other, level, with the PHP elephant giving a thumbs up" width="520">

## `#[Test]` as an alternative to the `test` prefix

PHP 8 attributes (covered in [Chapter 20](ch20-00-advanced-features.md)) give you a second way to mark a method as a test. You can then use any name:

```php,norun
<?php

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

final class RectangleTest extends TestCase
{
    #[Test]
    public function itCalculatesArea(): void
    {
        $rectangle = new Rectangle(8.0, 7.0);

        $this->assertEquals(56.0, $rectangle->area());
    }
}
```

Either style is fine; pick one per project and stick to it. This book uses the `test` prefix, because it is shorter.

## More assertions: `assertTrue`, and `assertEquals` vs. `assertSame`

```php,norun
<?php

final class RectangleTest extends TestCase
{
    public function testASquareIsDetected(): void
    {
        $square = new Rectangle(5.0, 5.0);

        $this->assertTrue($square->isSquare());
    }

    public function testEqualsVsSame(): void
    {
        $this->assertEquals(1, "1");   // passes, loose comparison, like ==
        $this->assertSame(1, "1");     // fails, strict comparison, like ===
    }
}
```

`assertTrue()` checks that a value is `true`. In the second method, one of the two lines fails.

**`assertEquals()` compares like `==`, and `assertSame()` compares like `===`.** [Chapter 3](ch03-02-data-types.md) explains the difference. `assertEquals()` accepts `1` and `"1"` as equal, while `assertSame()` checks both the type and the value.

<img src="images/ch12-equals-vs-same.png" alt="Two gates side by side: the assertEquals gate lets both the number 1 and the text 1 through, the assertSame gate lets the number through and stops the text" width="600">

Use `assertSame()` by default: the test then fails if a function returns a string where you expected an integer. Use `assertEquals()` only when you want the loose comparison.

A failing assertion tells you exactly what went wrong:

```console
$ vendor/bin/phpunit tests
1) RectangleTest::testEqualsVsSame
Failed asserting that 1 is identical to '1'.
```

In this message, "identical" tells you that PHPUnit compared the types too, and the quotes around the second `'1'` show that it is a string.
