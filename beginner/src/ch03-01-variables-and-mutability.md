# Variables, Constants, and Mutability

In the guessing game, `$guess` held a different number on every turn of the loop, while `$secretNumber` kept the same one from start to finish. You wrote both the same way. In PHP, you can also declare that a value must not change.

## Variables

**A PHP variable starts with a dollar sign, and that is nearly all the syntax there is:**

```php
<?php

$greeting = "Hello";
echo $greeting;

$greeting = "Goodbye";
echo $greeting;
```

You do not declare a variable first: it exists from the line where you assign it, as `$guess` did in the game. (There is a `var` keyword, left over from PHP 4, that only means something inside a class. You will not use it.)

The second assignment changes what the box holds. **Every PHP variable is mutable**, which means you can change its value at any time. In some other languages, you have to ask for that explicitly.

Try it: in the game, add `$secretNumber = 42;` right below the `random_int()` line. PHP accepts it, and you can now win on the first guess.

## Naming

Variable names are case-sensitive, so `$guess` and `$Guess` are two different boxes. A name starts with a letter or an underscore, and by convention it is written in `camelCase`:

```php
<?php

$userName = "damien";
$total_price = 42.50; // valid, but not idiomatic PHP
```

Both lines work. Most PHP projects use the first style for variables. **Whichever style a project uses, follow it everywhere in that project.**

## Constants

`$secretNumber` never changed during a game, but with one assignment inside the loop by mistake, you would have broken the game without any error message. For a value that must not change while the program runs (a configuration setting, a mathematical constant, the base URL of an API), use a constant:

```php
<?php

define('MAX_RETRIES', 3);
echo MAX_RETRIES;

const APP_NAME = 'GuessingGame';
echo APP_NAME;
```

<img src="images/ch03-variable-vs-constant.png" alt="A cardboard box with a paper label that can be peeled off and swapped, next to a stone with a name carved into it: the variable can change, the constant cannot" width="520">

**A constant has no `$`.** When you read `MAX_RETRIES` anywhere in a file, you know that its value cannot change, while `$maxRetries` could have been modified.

There are two ways to write one, and you will see both. `define()` is a function call, evaluated while the program runs, and it works anywhere. `const` is a language construct, resolved before the program runs, and it is only allowed at the top level of a file or inside a class, never in an `if` block or a function body. Outside a class, prefer `const`: it is easier to read.

## Mutability with arrays and objects

When you pass arrays and objects to functions, you also need to know whether the function can change your data. That is the subject of [Chapter 4](ch04-00-variables-and-references.md).
