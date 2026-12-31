# Magic Methods

**PHP calls some methods for you in specific situations**, for example when you put an object inside a string, or read a property that does not exist. They are called magic methods, and their names start with two underscores.

## `__construct` and `__destruct`

You already know `__construct()`, which PHP calls when you create an object. PHP calls `__destruct()` when the object is about to be freed, typically when the last variable pointing to it goes out of scope. You will rarely write one, since PHP frees memory for you, as explained in [Chapter 4](ch04-03-scope-and-gc.md). You can use it to close a network connection, for example.

## `__toString()`: using an object as a string

This is the one you will use most. PHP calls it whenever you use the object as a string: in a concatenation, inside double quotes, or with `echo`.

```php
<?php
declare(strict_types=1);

final class Money
{
    public function __construct(
        private int $cents,
        private string $currency,
    ) {
    }

    public function __toString(): string
    {
        return sprintf('%.2f %s', $this->cents / 100, $this->currency);
    }
}

$price = new Money(4999, 'USD');

echo "Total: {$price}\n";
echo 'Total: ' . $price . "\n";
```

```console
$ php money.php
Total: 49.99 USD
Total: 49.99 USD
```

PHP calls `__toString()` for both lines. **Write one for a class with an obvious textual form (money, a name, an identifier).** It must return a `string`.

<img src="images/ch17-magic-buttons.png" alt="An object drawn as a box with three buttons on its side, __toString, __get and __call, and the PHP elephant pressing the __toString button itself as the object is dropped into a line of text" width="520">

## `__get` and `__set`: dynamic property access

PHP calls these when your code reads or writes a property that the class does not declare:

```php
<?php
declare(strict_types=1);

final class Config
{
    private array $values = [];

    public function __get(string $name): mixed
    {
        return $this->values[$name] ?? null;
    }

    public function __set(string $name, mixed $value): void
    {
        $this->values[$name] = $value;
    }
}

$config = new Config();
$config->debug = true;

var_dump($config->debug);      // true
var_dump($config->unset_key);  // null
```

`$config->debug = true` looks like an ordinary property write. `Config` has no `$debug` property, so PHP calls `__set('debug', true)` instead, and the value lands in the private `$values` array. Reading `$config->debug` triggers `__get('debug')` the same way. **You can therefore store a value under any name.**

In exchange, when you read `$config->debug`, you cannot tell whether the value exists or where it comes from. Your editor cannot suggest its name, and PHPStan, from [Chapter 11](ch11-03-generic-style-code.md), cannot check it. **Only use `__get` and `__set` when you cannot know the names in advance**, for example for external data, and declare properties everywhere else.

## `__call`: intercepting method calls

PHP calls `__call()` when your code calls a method that the object does not have.

```php
<?php
declare(strict_types=1);

final class Logger
{
    public function __call(string $name, array $arguments): void
    {
        $level = strtoupper($name);
        echo "[{$level}] {$arguments[0]}\n";
    }
}

$logger = new Logger();
$logger->warning('Disk space is low.');
$logger->error('Connection refused.');
```

```console
$ php logger.php
[WARNING] Disk space is low.
[ERROR] Connection refused.
```

`Logger` has no `warning()` and no `error()`. Every call to a missing method lands in `__call()`, with the name as a `string` and the arguments as an `array`, and here you turn the name into a log level. Some libraries do this, but it has the same problem as `__get`: when you read the class, you cannot see which methods exist or which arguments they accept.

Try it: declare a real `warning()` method on `Logger`. The first call now goes to it, and only `error()` still reaches `__call()`. PHP looks for a declared method first and falls back to magic only when it finds none.

In your own code, declare the methods whenever you can.
