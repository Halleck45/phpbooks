# Functions

You have been calling functions since the first lines of the game. `random_int(1, 100)` picked the secret, `fgets(STDIN)` read a line, `trim()` cleaned it, `is_numeric()` checked it. Each one is a piece of work with a name: you give it something, and it usually gives something back. (`echo` looks like one, but as [Chapter 1](ch01-02-hello-world.md) noted, it is not.) You can also write your own:

```php
<?php

function greet($name) {
    return "Hello, {$name}!\n";
}

echo greet("Damien");
```

**`function`, a name, parentheses for the parameters, and a body in braces.** Call `greet("Damien")`, and inside the body `$name` holds `"Damien"`. Function names are conventionally `camelCase`. They are also case-insensitive when you call them, unlike variables, so `GREET("Damien")` would work. Please do not rely on that.

<img src="images/ch03-function-machine.png" alt="A function drawn as a small machine with a name plate: a value goes in through a funnel labeled with the parameter, the machine does its work, and a result comes out of a chute labeled return" width="560">

## Parameters and types

Give each parameter a type, the way you saw in [Data Types](ch03-02-data-types.md), and give the function a return type too:

```php
<?php

function greet(string $name): void {
    echo "Hello, {$name}!\n";
}
```

`: void` says this function hands nothing back: it is called purely for its side effect, printing here. **A function that does return something should say what:**

```php
<?php

function add(int $a, int $b): int {
    return $a + $b;
}

$sum = add(2, 3);
```

Type every parameter and every return value of every function you write, from here on. With `declare(strict_types=1)`, PHP then stops with an error when a function receives or returns a value of the wrong type.

## Default values

A parameter can have a default, which makes it optional when you call the function:

```php
<?php

function greet(string $name, string $greeting = "Hello"): string {
    return "{$greeting}, {$name}!\n";
}

echo greet("Damien");             // Hello, Damien!
echo greet("Damien", "Bonjour");  // Bonjour, Damien!
```

Parameters with defaults come after parameters without them. PHP matches arguments from left to right, so the required ones come first.

## Named arguments

You can also pass arguments by name, in any order. **Do this when a function has more than two or three parameters, because the call is easier to read:**

```php
<?php

echo greet(name: "Damien", greeting: "Bonjour");
echo greet(greeting: "Bonjour", name: "Damien"); // order no longer matters
```

When a function has several optional parameters, you can give only the one you want to change, without repeating the defaults before it.

## `return` leaves at once

**`return` exits the function immediately, with a value.** Nothing after it runs:

```php
<?php

function classify(int $n): string {
    if ($n < 0) {
        return "negative";
    }

    if ($n === 0) {
        return "zero";
    }

    return "positive";
}
```

There is no implicit "the last expression is the result" as in some languages. In PHP you always write `return`. Without it, the function returns `null`, which is usually a bug. If a function returns nothing on purpose, declare `: void`: PHP then reports an error if you return a value from it by accident.

## Functions as values

**You can store a function in a variable** and call it from there. You will use this in [Chapter 15](ch15-00-functional-features.md):

```php
<?php

$operation = 'add';
echo $operation(2, 3); // calls add(2, 3), if add() is defined above
```

You can also write a function without a name, called a [closure](ch15-01-closures.md), and pass it to other functions:

```php
<?php

$double = function (int $n): int {
    return $n * 2;
};

echo $double(21); // 42
```

You will pass closures to array functions, for example to filter a list.
