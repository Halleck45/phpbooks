# Closures and Arrow Functions

A closure is a function without a name. You met one at the end of Chapter 3, stored in a variable and called like any other function. This section adds that **a closure can use variables from the code around it**, either as a copy or as a reference.

## Capturing by value with `use`

Inside a closure, you cannot see the variables of the surrounding code by default. List the ones you need with `use`:

```php
<?php
declare(strict_types=1);

function makeMultiplier(int $factor): callable
{
    return function (int $n) use ($factor): int {
        return $n * $factor;
    };
}

$double = makeMultiplier(2);
$triple = makeMultiplier(3);

echo $double(21) . "\n"; // 42
echo $triple(21) . "\n"; // 63
```

`makeMultiplier(2)` runs, `$factor` holds 2, and the closure is created. **At that moment, `use ($factor)` copies the value of `$factor` into the closure**, by value, as in [Chapter 4](ch04-02-references.md).

`$double` therefore has a copy of 2, and `$triple` a copy of 3. If you change the original variable later, the copy in the closure does not change, like a photograph.

## Capturing by reference with `use (&$var)`

If you want the closure to share a variable with the code around it, write `use (&$var)`, with the same `&` as on function parameters:

```php
<?php
declare(strict_types=1);

function makeCounter(): callable
{
    $count = 0;

    return function () use (&$count): int {
        $count++;
        return $count;
    };
}

$counter = makeCounter();
echo $counter() . "\n"; // 1
echo $counter() . "\n"; // 2
echo $counter() . "\n"; // 3
```

`$count` is a local variable of `makeCounter()`, so PHP would normally free it when that function returns. **PHP keeps it here because the closure holds a reference to it**, and each call to `$counter()` adds one to it.

<img src="images/ch15-use-copy-vs-ref.png" alt="Two ways for a closure to capture a variable: with use, the closure walks away with a photograph of the box; with use and an ampersand, it stays tied to the original box by a rope" width="600">

Try it: remove the `&` and run the file again. Every call now gets its own fresh copy of `$count`, starting at 0, and the counter prints 1, 1, 1.

## Arrow functions: capture without asking

For a function with a single expression, such as the ones you pass to `array_map()`, you can write a shorter form, the arrow function:

```php
<?php
$factor = 3;
$triple = fn(int $n): int => $n * $factor;

echo $triple(14) . "\n"; // 42
```

**An arrow function automatically copies every variable it uses from the surrounding code**, as if you had written `use ($factor)`.

It comes with two limits. The body is a single expression: whatever follows `=>` is the return value, with no braces, no `return`, and no statements before it. Variables are always copied: when you need a reference, write a full closure.

## With array functions

You will often use arrow functions with `array_map()`, `array_filter()` and `usort()`:

```php
<?php
declare(strict_types=1);

$prices = [10.00, 25.50, 3.99, 100.00];

$withTax = array_map(fn(float $p): float => round($p * 1.2, 2), $prices);

$expensive = array_filter($prices, fn(float $p): bool => $p > 20.00);

usort($prices, fn(float $a, float $b): int => $a <=> $b);
```

`array_map()` runs the function on every element and returns a new array of the results. `array_filter()` keeps the elements for which the function returns `true`, or anything PHP treats as true. `usort()` sorts the array in place, calling the function to compare two elements at a time; `<=>`, the spaceship operator, is the standard way to write that comparison, since it returns a negative number, zero or a positive number depending on which side is bigger.

**Write a full closure when you need a reference, or more than one expression.** The rest of the time, use an arrow function.
