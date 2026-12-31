# Performance: Loops vs. Generators vs. Array Functions

Suppose you want to square two million integers and add them up. You can write that as a plain loop, with `array_map()`, or with a generator, and get the same number. **The three programs do not use the same time and memory.** This section measures both.

## A small benchmark

The same task, three ways:

```php
<?php
declare(strict_types=1);

const N = 2_000_000;

// 1. plain loop
$sum = 0;
for ($i = 1; $i <= N; $i++) {
    $sum += $i * $i;
}

// 2. array functions
$numbers = range(1, N);
$squares = array_map(fn(int $n): int => $n * $n, $numbers);
$sum = array_sum($squares);

// 3. generator
function squares(int $max): Generator {
    for ($i = 1; $i <= $max; $i++) {
        yield $i * $i;
    }
}
$sum = 0;
foreach (squares(N) as $square) {
    $sum += $square;
}
```

Run each version in its own process, so that one does not inflate another's peak-memory reading, and measure with `hrtime()` and `memory_get_peak_usage()`. On the machine this book was written on:

```console
loop              ~100 ms   peak memory:   2 MB
array functions   ~140 ms   peak memory:  66 MB
generator         ~170 ms   peak memory:   2 MB
```

<img src="images/ch15-three-ways.png" alt="Three runners on a track: the loop sprints ahead carrying a small cup, the array functions lag under two enormous sacks, and the generator carries a small cup but stops at every step to hand over one value" width="600">

You will get different numbers on your machine, depending on your PHP version and your hardware. **In this measurement, the plain loop is the fastest, and uses as little memory as the generator.** The array functions take more time and 66 MB, because `range()` builds an array of two million elements, then `array_map()` builds a second one. The generator is the slowest, since PHP pauses and resumes the function two million times, but it uses very little memory, because it only keeps one value at a time.

## Which one to use

Speed is only one of the reasons to choose between them.

**Use a `for` or `foreach` loop** when speed matters, when you need more than one line of logic, or when you are not sure.

**Use a generator for data that is too large for memory**, such as a huge file or an API with many pages, as you did in `phpgrep`. If all the data fits easily in memory, you do not need one.

**Use `array_map()` and `array_filter()` for a simple operation on a small or medium array.** One line with `array_map(fn($x) => ..., $items)` is often easier to read than a loop. Each of these functions builds a new array, which only matters with a very large number of items.

## Measure your own code

With small data, choose the version that is easiest to read, because you will not notice the difference in speed. If you think a part of your program is too slow, write a short benchmark like the one above before you change it.
