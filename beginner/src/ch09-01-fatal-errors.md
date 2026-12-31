# Unrecoverable Errors: Fatal Errors and `Error`

Some problems come from a mistake in your code: you called a method that does not exist, you passed a string to a function that expects an integer with strict types on, or you divided by zero. **When this happens, the program should stop so that you can fix it.**

PHP represents this family with the `Error` class and its subclasses. Three you will meet constantly:

```php
<?php

declare(strict_types=1);

function half(int $n): int
{
    return $n / 0; // DivisionByZeroError
}

function double(int $n): int
{
    return $n * 2;
}

double("four"); // TypeError: strict_types is on, no silent conversion

$user = null;
$user->getName(); // Error: Call to a member function getName() on null
```

`DivisionByZeroError`, `TypeError` and the plain `Error` you get from calling a method on `null` each tell you what went wrong and on which line. Run the file. It stops at `double("four")`, the first mistake it executes. Comment that line out, run again, and the call on `null` takes its turn; call `half(3)` and the division does. You get the `TypeError` because of `declare(strict_types=1)`, which you met in [Data Types](ch03-02-data-types.md).

## Before PHP 7

In code written before PHP 7, you will see many `null` checks and `is_int()` checks inside functions. At that time, you could not catch most of these problems. When you called a method on `null`, the script stopped with a fatal error. When you passed the wrong type, PHP could convert the value or print a warning, and continue.

PHP 7 introduced `Error`, and PHP 8 uses it in more situations. **Nearly all of these problems are now objects implementing `Throwable`, the same interface `Exception` implements.** You can therefore write `catch (Error $e)` and keep the program running, but you usually should not.

## When to catch an `Error`

Before you catch an error, ask what you will do with it. Compare:

```php,norun
<?php

declare(strict_types=1);

// Reasonable: the input is genuinely unpredictable, and there's a sensible fallback.
try {
    $config = json_decode($configJson, associative: true, flags: JSON_THROW_ON_ERROR);
} catch (\JsonException $e) {
    $config = [];
}

// Unreasonable: papering over a bug instead of fixing it.
try {
    $total = $order->getTotal(); // $order might be null due to a bug upstream
} catch (\Error $e) {
    $total = 0; // now every bug in this code path just... returns zero, silently
}
```

The first `try` handles a situation that really can happen: JSON from the outside world is sometimes malformed, and falling back to an empty config can be a good choice. The second `try` hides a bug: when `$order` is `null`, the total is zero. Six months later, someone notices that some totals are zero, and has no exception and no log line to find out why.

<img src="images/ch09-catch-eats-evidence.png" alt="A catch block drawn as a creature swallowing an error message whole, while a developer later searches the empty floor with a magnifying glass and finds nothing" width="560">

> [!WARNING]
> When you catch `\Error` and do nothing with it, you lose the message and the stack trace that you need to find the bug.

**Catch `Error` and its subclasses only with a good reason and a narrow, specific type.** If your own code produces a `TypeError`, correct the call. [To Throw or Not to Throw](ch09-03-to-throw-or-not-to-throw.md) comes back to this.
