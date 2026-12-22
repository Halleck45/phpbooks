# Storing Lists of Values with Indexed Arrays

In an indexed array, you store values in order and read each one by its position. Many languages call this an array or a list. You build one with square brackets:

```php
<?php

declare(strict_types=1);

$fruits = ['apple', 'banana', 'cherry'];

echo $fruits[0] . "\n"; // apple
echo $fruits[2] . "\n"; // cherry
echo count($fruits) . "\n"; // 3
```

**Positions start at 0, not 1.** `$fruits[0]` is the first element and `$fruits[2]` the third and last.

`count()` gives you the number of elements. PHP keeps that number up to date, so `count()` is fast even on a large array, and you can use it in a loop condition.

## Appending

You often start with an empty array and add values to it. To add a value at the end, write a pair of empty square brackets:

```php
<?php

declare(strict_types=1);

$shoppingList = [];

$shoppingList[] = 'milk';
$shoppingList[] = 'eggs';
$shoppingList[] = 'bread';

print_r($shoppingList);
// Array
// (
//     [0] => milk
//     [1] => eggs
//     [2] => bread
// )
```

Read `$shoppingList[] = 'milk'` as **"put this in the next free position."** PHP keeps track of that position for you.

<img src="images/ch08-append.png" alt="A row of three boxes numbered 0, 1 and 2, and the PHP elephant sliding a fourth box into the empty slot at the end, which already carries the tag 3" width="520">

Try it: print `count($shoppingList)` after each line. 1, 2, 3.

## Arrays are ordered maps

**There is no separate list type in PHP.** `['apple', 'banana', 'cherry']` is shorthand for `[0 => 'apple', 1 => 'banana', 2 => 'cherry']`: an indexed array is an array whose keys happen to be 0, 1, 2. Underneath, every PHP array is the same structure, a map from keys to values that remembers insertion order.

This is why, when you filter an indexed array, the remaining values keep their original keys:

```php
<?php

declare(strict_types=1);

$numbers = [10, 15, 20, 25, 30];

$even = array_filter($numbers, fn (int $n) => $n % 2 === 0);

print_r($even);
// Array
// (
//     [0] => 10
//     [2] => 20
//     [4] => 30
// )
```

<img src="images/ch08-filter-gaps.png" alt="Three rows of boxes: the original array with keys 0 to 4, the result of array_filter with keys 1 and 3 removed and the others left in place, and the result of array_values renumbered 0, 1, 2" width="560">

Keys `1` and `3` are gone, and the others have not moved. **If you need a clean `0, 1, 2` sequence afterwards, `array_values()` renumbers it:**

```php
<?php

$reindexed = array_values($even); // [10, 20, 30]
```

## Common functions

Here are the functions you will use most often with lists:

```php
<?php

declare(strict_types=1);

$scores = [88, 92, 74, 95, 60];

array_push($scores, 100);        // append (same as $scores[] = 100, but explicit)
$last = array_pop($scores);      // removes and returns the last element (100)

$passing = array_filter($scores, fn (int $s) => $s >= 60);
$grades = array_map(fn (int $s) => $s >= 90 ? 'A' : 'B', $passing);

sort($scores); // sorts in place, re-indexes from 0

$hasTopScore = in_array(95, $scores, strict: true);

echo implode(', ', $grades) . "\n";
```

`array_map()` transforms every element and returns an array of the same length. `array_filter()` keeps the elements that pass a test and, as you just saw, keeps their keys too. `sort()` is different: it changes the array in place and renumbers it from 0, which matters if you were relying on the old keys.

`in_array()` searches for a value. **Pass `strict: true`** so it compares with `===` instead of PHP's loose default, for the reasons given in [Data Types](ch03-02-data-types.md).

`array_push()` and `$scores[] = ...` do the same job for a single value. `array_push()` can take several values at once.
