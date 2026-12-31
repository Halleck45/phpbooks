# List and Array Destructuring

**You can also use destructuring with nested arrays, and with arrays that have keys.**

## Nested destructuring

If an array contains other arrays, write the same structure on the left:

```php
<?php

$point = [[1, 2], 3];

[[$x, $y], $z] = $point;

echo "x={$x}, y={$y}, z={$z}\n"; // x=1, y=2, z=3
```

Compare the two sides: `[[$x, $y], $z]` and `[[1, 2], 3]`. This is easier to read than `$point[0][0]`.

## Keyed destructuring

In an application, your arrays often have keys: a database row, decoded JSON, a submitted form. In that case, write the keys on the left:

```php
<?php

$userData = [
    'name' => 'Priya',
    'age' => 29,
    'email' => 'priya@example.com',
];

['name' => $name, 'age' => $age] = $userData;

echo "{$name} is {$age}.\n"; // Priya is 29.
```

**You only name the keys you need**: here, PHP ignores `email`.

<img src="images/ch19-keyed-pick.png" alt="A chest of drawers labeled name, age and email; two hands pull out the name and age drawers, whose contents flow into the variables $name and $age, while the email drawer stays shut" width="520">

You can combine keys and nesting:

```php
<?php

$response = [
    'status' => 'ok',
    'user' => ['name' => 'Priya', 'age' => 29],
];

['user' => ['name' => $name, 'age' => $age]] = $response;

echo "{$name}, {$age}\n"; // Priya, 29
```

## Swapping two variables

With destructuring, you can swap two variables without a third one:

```php
<?php

$a = 1;
$b = 2;

[$a, $b] = [$b, $a];

echo "a={$a}, b={$b}\n"; // a=2, b=1
```

<img src="images/ch19-swap.png" alt="Two boxes labeled $a and $b holding 1 and 2; a tray on the right is filled first with 2 and 1 in swapped order, then poured back into the boxes" width="560">

PHP first builds the array `[$b, $a]` on the right, with both original values, and then assigns them to `$a` and `$b` on the left.

## Missing keys

If the array does not have a key or a position you asked for, the variable is `null`, and PHP shows a warning but does not throw an exception. Try it: remove `'age'` from `$userData` above and run the file again.

> [!WARNING]
> **PHP does not check the structure of the array for you.** You can write five variables for an array of three elements.

When the data comes from a user or another program, check it before you use destructuring.
