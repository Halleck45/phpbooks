# How PHP Manages Values: Copy-on-Write

Assign an array to a second variable, add something to the second one, and look at the first:

```php
<?php

$original = [1, 2, 3];
$copy = $original;

$copy[] = 4;

var_dump($original); // array(3) { [0]=> int(1) [1]=> int(2) [2]=> int(3) }
var_dump($copy);     // array(4) { [0]=> int(1) [1]=> int(2) [2]=> int(3) [3]=> int(4) }
```

`$original` still has three elements. **Copying an array gives you an independent array**: change the copy all you want, the original does not move. Picture `$copy = $original` as PHP walking through the array and duplicating every element into a fresh box. For most day-to-day PHP, that is all you need to know.

## When PHP makes the copy

If PHP duplicated every array as soon as you assigned it, it would often do so for nothing, because many arrays are never modified. **PHP waits, and only copies the array when you change one of the two.** This is called copy-on-write.

The assignment `$copy = $original` makes both names point at the same array data, and PHP keeps a small count of how many variables share it. As long as you only read, they keep sharing it. On the first write through one of them (`$copy[] = 4` above), PHP makes a separate copy and applies the change to that copy alone.

<img src="images/ch04-copy-on-write.png" alt="Before the write, $original and $copy are two labels on the same box of values. The first write through $copy makes PHP duplicate the box, and only then do the two variables have their own array" width="600">

```php
<?php

$original = ["apple", "banana"];
$copy = $original; // no copying has happened yet, both point at the same data

foreach ($copy as $fruit) {
    echo $fruit . "\n"; // just reading, still sharing
}

$copy[] = "cherry"; // *now* PHP actually duplicates the array
```

Your program gives the same results either way: this is only an optimization. You will meet the term "copy-on-write" when you read about PHP performance.

## Why this matters for functions

Pass an array into a function, and the function receives what behaves like its own copy:

```php
<?php
declare(strict_types=1);

function addTax(array $prices): array
{
    foreach ($prices as $key => $price) {
        $prices[$key] = round($price * 1.2, 2);
    }
    return $prices;
}

$cart = ["book" => 10.00, "pen" => 2.00];
$withTax = addTax($cart);

var_dump($cart);     // unchanged: book => 10.00, pen => 2.00
var_dump($withTax);  // book => 12.00, pen => 2.40
```

`addTax()` changes `$prices`, and `$cart` stays the same. **A function that takes an array cannot reach back and rewrite the caller's data**, unless the caller explicitly allows it. That is usually what you want. Try it: add `$prices["hat"] = 5.00;` just before the `return` and dump `$cart` again. Still two items.

Sometimes you do want a function to modify the caller's array in place. You need a reference for that, which is the subject of the [next section](ch04-02-references.md).

Everything above is about arrays. When you assign an object to another variable, you do not get an independent copy. The next section explains this too.
