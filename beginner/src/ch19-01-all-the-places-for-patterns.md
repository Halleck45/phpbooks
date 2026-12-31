# Where `match` and Destructuring Can Be Used

An assignment normally puts one value into one variable. **With destructuring, you take several values out of an array and put them into several variables, in a single statement.** You write the variables on the left, in the same structure as the array.

## The two syntaxes

PHP has had this for a long time, under the name `list()`:

```php
<?php

$coordinates = [4, 7];

list($x, $y) = $coordinates;

echo "x={$x}, y={$y}\n";
```

The square-bracket form came later and does exactly the same thing:

```php
<?php

$coordinates = [4, 7];

[$x, $y] = $coordinates;

echo "x={$x}, y={$y}\n";
```

<img src="images/ch19-shape-stencil.png" alt="The pattern [$x, $y] drawn as a stencil laid over the array [4, 7], with each value dropping through its hole into the variable with the matching name" width="560">

In both forms, the first element goes to the first variable, the second to the second, and so on. You will see `list()` in older code, but write the bracket form, which is shorter.

Try it: change the array to `[4, 7, 9]` and run again. PHP ignores the third value.

## Inside a foreach

You can also use destructuring in a `foreach`:

```php
<?php

$pairs = [
    ['Alice', 30],
    ['Bob', 25],
    ['Carol', 35],
];

foreach ($pairs as [$name, $age]) {
    echo "{$name} is {$age} years old.\n";
}
```

```console
$ php pairs.php
Alice is 30 years old.
Bob is 25 years old.
Carol is 35 years old.
```

Without it, the loop body would read `$pair[0]` and `$pair[1]`, and the next reader would have to guess what position 0 means. **With `foreach ($pairs as [$name, $age])`, each value has a name.**

## Skipping elements

If you do not need a value, leave its place empty:

```php
<?php

$row = [1, 'Second', 'Third'];

[, $second, $third] = $row;

echo "{$second}, {$third}\n"; // Second, Third
```

With nothing before the first comma, PHP skips the first value, and you do not need an `$unused` variable.
