# Errors and Exceptions

**PHP has exceptions, and they work the way Python's or Java's do. It also has an older mechanism, engine errors, that predates exceptions and still exists.** Most developers now convert engine errors to exceptions. This chapter shows the exception model, then the configuration that does the conversion.

## Error and Exception

Everything you can `throw` and `catch` implements `Throwable`. Under it sit two families.

`Error` is what the engine throws when your code is wrong: `TypeError` for a bad argument, `ValueError` for a right type with an impossible value, `ArgumentCountError`, `DivisionByZeroError`, `UnhandledMatchError` when a `match` finds no arm. You do not throw these yourself, and you rarely catch them, because they indicate a bug in the code.

`Exception` is for the ones you throw. PHP ships a small set in the SPL, with names that describe their use: `InvalidArgumentException`, `RuntimeException`, `LogicException`, `DomainException`, `OutOfRangeException`, `UnexpectedValueException`. Extend one of these instead of `Exception` directly, so that callers can catch a more precise family.

<img src="images/ch08-throwable-tree.png" alt="A tree with Throwable at the root splitting into two branches: Error, whose leaves are TypeError, ValueError and UnhandledMatchError with a small gear icon, and Exception, whose leaves are RuntimeException, InvalidArgumentException and a leaf labelled yours" width="560">

The syntax is close to Java's:

```php
<?php
declare(strict_types=1);

function parsePort(string $raw): int
{
    if (!ctype_digit($raw)) {
        throw new InvalidArgumentException("Not a port: $raw");
    }

    return (int) $raw;
}

try {
    $port = parsePort('80a');
} catch (InvalidArgumentException|ValueError $e) {
    echo 'Bad input: ', $e->getMessage(), PHP_EOL;
} finally {
    echo 'Done.', PHP_EOL;
}
```

`|` catches several types in one block (PHP 7.1). `finally` runs whether or not something was thrown. Catch `Throwable` when you truly mean everything, for instance at the top of a worker loop.

## No checked exceptions, no error values

**A PHP function signals failure by throwing or by returning `null`.** Nothing forces the caller to handle either, and nothing in the signature lists what may be thrown. If you come from Java, there is no `throws` clause and no compile-time check; your IDE, PHPStan and Psalm read the `@throws` docblock, and the engine ignores it. If you come from Go or Rust, there is no error return value and no `Result` type in the language. A handful of libraries offer one, but idiomatic PHP does not use them.

When a value may be absent, use a nullable return type and `??`:

```php
<?php
declare(strict_types=1);

function findUser(int $id): ?array
{
    return $id === 1 ? ['name' => 'Ada'] : null;
}

$name = findUser(2)['name'] ?? 'anonymous';
echo $name, PHP_EOL; // anonymous
```

Return `null` when absence is normal, and throw when it is not. Since `throw` is an expression (PHP 8.0), the two combine in one line:

```php,norun
$user = findUser($id) ?? throw new RuntimeException("No user $id");
```

## Custom exceptions carry data

A custom exception is a class, so it can hold typed context and offer a named constructor that builds the message for you:

```php
<?php
declare(strict_types=1);

final class InsufficientFunds extends DomainException
{
    public function __construct(
        public readonly int $requested,
        public readonly int $available,
        ?Throwable $previous = null,
    ) {
        parent::__construct(
            "Requested $requested, only $available available",
            previous: $previous,
        );
    }

    public static function forWithdrawal(int $requested, int $available): self
    {
        return new self($requested, $available);
    }
}

try {
    throw InsufficientFunds::forWithdrawal(100, 40);
} catch (InsufficientFunds $e) {
    echo $e->available, PHP_EOL; // 40
}
```

Use the `previous` argument to chain exceptions. **Catch a low-level exception, wrap it in one that means something to your caller, and pass the original as `previous`.** You can then call `getPrevious()` to go back to the original.

```php,norun
try {
    $pdo->query($sql);
} catch (PDOException $e) {
    throw new RuntimeException('Order lookup failed', previous: $e);
}
```

## Engine errors

Before exceptions existed, PHP reported problems by emitting an error of a given level (notice, warning, fatal) and, for anything short of fatal, carrying on. Most of that machinery has been folded into `Error` exceptions over the years: division by zero throws, a wrong argument type throws, calling a method on `null` throws. **A few conditions still emit a warning and continue**: reading an undefined variable, an undefined array key, an undefined property, and every deprecation notice.

```php
<?php
declare(strict_types=1);

$config = [];
echo $config['debug']; // Warning: Undefined array key "debug"
echo 'still running', PHP_EOL;
```

You probably did not expect the script to print "still running". To stop at the first problem, install one handler at bootstrap that turns every engine error into an exception, as the full-stack frameworks do:

```php
<?php
declare(strict_types=1);

error_reporting(E_ALL);

set_error_handler(function (int $severity, string $message, string $file, int $line): bool {
    throw new ErrorException($message, 0, $severity, $file, $line);
});

$config = [];
echo $config['debug']; // ErrorException: Undefined array key "debug"
```

<img src="images/ch08-error-handler-funnel.png" alt="Small paper notes labelled warning, notice and deprecated fall from above into a funnel. Out of the funnel's spout comes a single neat envelope stamped with the word exception, which lands in a try block drawn as a box" width="420">

`ErrorException` is a built-in exception that remembers the severity. From then on, you can catch warnings with `try` like any other exception.

You also need three settings. `error_reporting(E_ALL)` makes sure nothing is filtered out. `display_errors` is `On` in development and `Off` in production, where errors go to the log instead: an uncaught exception on a public page must never print a stack trace. `set_exception_handler()` receives whatever reaches the top without being caught, which is where you log it and render a generic error page. PHP 8.5 adds `get_error_handler()` and `get_exception_handler()` so that libraries can inspect what is installed before wrapping it.

## What cannot be caught

Fatal errors end the request: running out of memory, exceeding `max_execution_time`, declaring the same class twice. No `catch` sees them. (A parse error in an included file, on the other hand, is a `ParseError` you can catch since PHP 7.) If you must react, `register_shutdown_function()` runs after the script stops, and `error_get_last()` tells you whether the stop was clean. Since PHP 8.5, a fatal error prints a backtrace, so you can see which line ran out of memory.

## Two operators to recognise

You will meet `@` in older code: `@file_get_contents($url)`. **It silences any warning the expression emits.** Your error handler is still called, but `error_reporting()` returns a reduced mask inside it, which is how a handler can tell that `@` was used. Avoid the operator, except around a function that warns and returns `false` on failure, when you check the return value right after. Even there, prefer a function that throws, if one exists.

`assert()` is the other one. It is a development-time check, stripped from production when `zend.assertions` is set to `-1` in `php.ini`, which is the recommended production value. Use it for invariants that document intent, never for input validation.

## The trap

The first mistake is catching `Exception` in a top-level handler and believing you caught everything. A `TypeError` is an `Error`, so that block does not catch it. Catch `Throwable` at the boundary.

The second is the empty catch:

```php
try {
    $cache->delete($key);
} catch (Throwable) {
}
```

You can omit the variable (PHP 8.0) to show that you ignore the exception on purpose, and sometimes that is right. For anything that matters, at least log it, or you may not notice the bug for months.

PHP has to find the files where you define your exception classes, and [Namespaces, Composer, and Autoloading](ch09-composer-and-namespaces.md) explains how it does.
