# Recoverable Errors with Exceptions

The previous section was about bugs. This one is about problems your code should expect: a file that might not exist, an age that might be negative, an API that might refuse the request. The function that finds the problem often does not know what to do about it. **By throwing an exception, it reports the problem to the code that called it.**

## `try`, `catch`, `finally`

The syntax is similar to most languages that have exceptions:

```php
<?php

declare(strict_types=1);

function readConfig(string $path): array
{
    if (!file_exists($path)) {
        throw new \RuntimeException("Config file not found: {$path}");
    }

    return json_decode(file_get_contents($path), associative: true);
}

try {
    $config = readConfig('config.json');
    echo "Loaded " . count($config) . " settings.\n";
} catch (\RuntimeException $e) {
    echo "Couldn't load config: {$e->getMessage()}\n";
    $config = [];
} finally {
    echo "Config load attempt finished.\n";
}
```

Run it with no `config.json` next to the file. `readConfig()` reaches the `throw`, and normal execution stops right there: nothing after the `throw` runs, and neither does the `echo "Loaded..."` line back in the caller. **PHP jumps to the nearest enclosing `catch` whose type matches, even if it is several function calls away.**

<img src="images/ch09-exception-climbs.png" alt="An exception rising through three floors of a building, from the function that threw it, past a function that never sees it, up to a catch block on the top floor that stops it" width="500">

In the drawing, each floor of the building is a function. The exception goes up floor by floor until a `catch` stops it. If no `catch` does, PHP stops the program and prints the message and the stack trace.

PHP runs the `finally` block in every case, with or without an exception. Use it for cleanup, like closing a file or releasing a lock.

> [!TIP]
> Try it: create a `config.json` containing `{"debug": true}` and run again. The `catch` block is skipped this time, and `finally` still prints its line.

## `Exception` versus `Error`, and `Throwable`

PHP's exception hierarchy has two parallel branches growing from the same interface, `Throwable`.

<img src="images/ch09-throwable-tree.png" alt="A tree with Throwable at the root and two branches: Exception, with RuntimeException, InvalidArgumentException and JsonException as leaves, and Error, with TypeError and DivisionByZeroError as leaves" width="520">

`Exception` and its subclasses (`InvalidArgumentException`, `RuntimeException`, `JsonException`) are for problems you can expect and recover from. `Error` and its subclasses (`TypeError`, `DivisionByZeroError`) are the bugs of the previous section.

**`catch (\Exception $e)` catches exceptions but not an `Error`; `catch (\Throwable $e)` catches both.** Use `\Throwable` only at the top level of an application, to log whatever nobody else handled before the program stops. Elsewhere, you would hide bugs with it.

## Catching several types at once

A single `catch` can list several types separated by `|`, when you want to handle them the same way:

```php,norun
<?php

declare(strict_types=1);

try {
    $result = $client->send($request);
} catch (ConnectionException|TimeoutException $e) {
    echo "Network problem, retrying: {$e->getMessage()}\n";
    $result = retry($request);
}
```

If you handle them differently, write two `catch` blocks.

## Writing your own exception

You can use `RuntimeException` and `InvalidArgumentException` in many cases, but you will also write your own. **With a specific exception class, the caller can catch that problem and nothing else**, without reading the message:

```php
<?php

declare(strict_types=1);

class InvalidAgeException extends \Exception
{
    public function __construct(
        public readonly int $age,
    ) {
        parent::__construct("Invalid age: {$age}. Must be between 0 and 150.");
    }
}

function registerUser(string $name, int $age): void
{
    if ($age < 0 || $age > 150) {
        throw new InvalidAgeException($age);
    }

    echo "Registered {$name}, age {$age}.\n";
}

try {
    registerUser('Alice', -5);
} catch (InvalidAgeException $e) {
    echo "Registration failed: {$e->getMessage()}\n";
    echo "Offending value was: {$e->age}\n";
}
```

Because you extend `\Exception`, you get its methods: `getMessage()`, `getCode()`, `getPrevious()`, and a stack trace through `getTraceAsString()`. Pass your message to `parent::__construct()`, otherwise `getMessage()` returns an empty string. `InvalidAgeException` also keeps `$age` in a readonly property, so you can use it in the `catch` block.

You will write another one in [Chapter 14](ch14-00-a-cli-project.md).
