# Data Types

The keyboard gave the game the text "42", and the game needed the number 42. You converted one into the other with `(int)`, and this section explains why. **In PHP, you can write a whole program without naming a single type. You can also declare types, and PHP then checks them while the program runs.**

## Scalar types

Four types hold a single value each:

```php
<?php

$age = 41;           // int
$price = 19.99;      // float
$name = "Damien";    // string
$isReady = true;     // bool
```

An integer for counting, a float for measuring, a string for text, a boolean for yes or no. The game used three of them without saying so: `$secretNumber` was an int, the raw input a string, and `is_numeric()` answered with a bool.

You can ask PHP what a variable holds with `gettype()`, or, far more useful while debugging, with `var_dump()`:

```php
<?php

var_dump($age);
// int(41)

var_dump($price);
// float(19.99)
```

**`var_dump()` shows the type along with the value, which `echo` never does.** Try it: in the game, add `var_dump($input);` right after the line that reads the keyboard, type 42, and read the answer. `string(2) "42"`: two characters of text, not a number.

## Compound types

Two types hold collections of other things.

**You use an array for any collection**: a list, a dictionary, a stack or a queue are all the same type in PHP:

```php
<?php

$fruits = ["apple", "banana", "cherry"];   // indexed
$prices = ["apple" => 0.5, "banana" => 0.3]; // associative
```

All of [Chapter 8](ch08-00-common-collections.md) is about arrays.

**Objects** are instances of classes, PHP's way of bundling data with the behavior that operates on it. Objects properly start in [Chapter 5](ch05-00-classes.md); before then, you will only see the odd one in passing.

## Special types

`null` stands for "no value at all", which is different from zero or an empty string:

```php
<?php

$middleName = null;
```

You will meet `null` constantly, usually as the answer to "did this function find anything, or not." PHP 8 added an operator to work with it, the nullsafe operator (`?->`), covered in [Chapter 6](ch06-00-enums.md).

## Type juggling, and how to avoid it

**When an operator needs a certain type, PHP converts the value for you.**

```php
<?php

var_dump("5" + 3);      // int(8)
var_dump("5" . 3);      // string(2) "53"
var_dump(0 == "abc");   // false, as of PHP 8 (this used to be true!)
```

<img src="images/ch03-type-juggling.png" alt="The same two values, the text 5 and the number 3, going into a plus sign and coming out as the number 8, then going into a dot and coming out as the text 53: the operator decides the conversion" width="560">

`+` wants numbers, so the string `"5"` becomes a number. `.` (string concatenation) wants strings, so the integer `3` becomes text. This is called *type juggling*. Older PHP tutorials complain about it, mostly because comparison with `==` had some surprising rules before PHP 8. A similar conversion turned `"banana"` into a silent `0` in the game.

Two habits protect you from most of these surprises.

**Prefer `===` over `==`.** Strict comparison checks the type *and* the value, with no conversion, so `0 === "abc"` is `false`. Use `==` only when you want the conversion.

**Turn on strict types.** Put this as the very first statement of a file, right after `<?php`:

```php
<?php
declare(strict_types=1);

function double(int $n): int {
    return $n * 2;
}

double("4"); // TypeError: no silent conversion here
```

<img src="images/ch03-strict-types-door.png" alt="A doorway labeled strict_types=1 into a function; a bouncer lets the number 4 through and stops the text 4 in quotes at the door" width="520">

Without `declare(strict_types=1)`, PHP quietly converts `"4"` to `4` when it reaches a parameter typed `int`. With it, the same call throws a `TypeError` that tells you which value was wrong. Turn it on in every file you write.

Type declarations on parameters, on return values and, later, on properties, appear in every example from here on. They are optional in PHP, but I recommend that you always write them.
