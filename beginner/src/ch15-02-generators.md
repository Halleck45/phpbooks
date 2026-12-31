# Processing a Series of Items with Generators

So far, when a function returned several values, you built an array, filled it, and returned it. With a very long series, this uses a lot of memory, and you wait for the whole array before you can use the first value. **A generator is a function that produces its values one at a time, when you ask for them.**

## With an array

Here is an ordinary function that returns the first `$max` square numbers:

```php
<?php
declare(strict_types=1);

function squaresUpTo(int $max): array
{
    $result = [];
    for ($i = 1; $i <= $max; $i++) {
        $result[] = $i * $i;
    }
    return $result;
}

foreach (squaresUpTo(5) as $square) {
    echo $square . "\n";
}
```

`squaresUpTo()` builds the entire array before the `foreach` starts. That is fine for five squares. For five million, you keep five million integers in memory before you print anything, even if you only need the first three.

## With `yield`

Replace `return` with `yield`, and change the return type to `Generator`:

```php
<?php
declare(strict_types=1);

function squaresUpTo(int $max): Generator
{
    for ($i = 1; $i <= $max; $i++) {
        yield $i * $i;
    }
}

foreach (squaresUpTo(5) as $square) {
    echo $square . "\n";
}
```

The `foreach` is the same as before. **A function that contains `yield` does not run its body when you call it.** `squaresUpTo(5)` returns a `Generator` object immediately, without computing anything. PHP then runs the function up to the next `yield` each time `foreach` asks for a value, so there is only one square in memory at a time.

<img src="images/ch15-array-vs-generator.png" alt="A baker handing over a whole tray of loaves at once, compared with the same baker handing one loaf at a time while the customer asks for the next" width="600">

Imagine a bakery: with the array, the baker bakes every loaf before giving you a full tray. With the generator, the baker gives you one loaf at a time, and bakes the next one when you ask for it.

## The order of execution

Add some `echo` lines to see when PHP runs each part:

```php
<?php
function countUp(): Generator
{
    echo "starting\n";
    for ($i = 1; $i <= 3; $i++) {
        echo "about to yield {$i}\n";
        yield $i;
        echo "resumed after {$i}\n";
    }
}

$gen = countUp();
echo "generator created, nothing has run yet\n";

foreach ($gen as $value) {
    echo "got {$value}\n";
}
```

```console
$ php lazy.php
generator created, nothing has run yet
starting
about to yield 1
got 1
resumed after 1
about to yield 2
got 2
resumed after 2
about to yield 3
got 3
resumed after 3
```

When you call `countUp()`, PHP prints nothing, not even `"starting"`, because it has not run the body yet. It starts when `foreach` asks for the first value, and stops at `yield`, which gives `1` to the loop. When `foreach` asks for the next value, PHP prints `"resumed after 1"` and continues from where it stopped, with the same value in `$i`.

<img src="images/ch15-yield-bookmark.png" alt="A function drawn as an open book with a bookmark at the yield line: a value goes out to the foreach loop, and the next request reopens the book at the bookmark" width="560">

**PHP pauses the function at each `yield`, and resumes it when you ask for the next value.**

## Associative generators

`yield` can produce key-value pairs too, with the same `key => value` syntax you use to build an associative array:

```php
<?php
function statusCodes(): Generator
{
    yield 200 => 'OK';
    yield 404 => 'Not Found';
    yield 500 => 'Internal Server Error';
}

foreach (statusCodes() as $code => $message) {
    echo "{$code}: {$message}\n";
}
```

`foreach` gets the pairs one at a time, as before.

You still need an array when you want to read a value by its key, count the values, or call `array_map()`. **Use a generator when you go through the values once and do not need them all in memory at the same time.** Later in this chapter, you will use one to read a large file.
