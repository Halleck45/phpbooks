# Reusing Code with PHP Traits

An interface contains no code. **A trait contains properties and methods that PHP copies into a class for you, as if you had typed them there yourself.**

Say two classes with nothing in common, a `PaymentProcessor` and a `ReportGenerator`, both want to write timestamped messages somewhere. You can put the logging code in a trait and use it in both.

```php
<?php

trait LoggableTrait
{
    private array $log = [];

    public function log(string $message): void
    {
        $this->log[] = sprintf('[%s] %s', date('H:i:s'), $message);
    }

    public function getLog(): array
    {
        return $this->log;
    }
}
```

A trait looks like a class, but you cannot write `new LoggableTrait()`, or use `LoggableTrait` as a type. You can only add it to a class with `use`:

```php
<?php

class PaymentProcessor
{
    use LoggableTrait;

    public function charge(float $amount): void
    {
        $this->log("Charging \${$amount}");
    }
}

class ReportGenerator
{
    use LoggableTrait;

    public function generate(): void
    {
        $this->log('Generating monthly report');
    }
}

$processor = new PaymentProcessor();
$processor->charge(42.00);

var_dump($processor->getLog());
// array(1) { [0]=> string(...) "[14:32:01] Charging $42" }
```

`PaymentProcessor` and `ReportGenerator` now both have a working `log()` method, a `getLog()` method, and a private `$log` property.

<img src="images/ch11-trait-paste.png" alt="A small elephant pastes the same sheet of code, headed log(), into two unrelated class boxes, PaymentProcessor and ReportGenerator, with a glue stick" width="560">

They remain two unrelated classes: `$processor instanceof LoggableTrait` is always `false`.

## Trait or inheritance?

You could also make both classes extend a shared `LoggableBase` class. But **a PHP class can only have one parent**, and you would use it only for logging, for two classes that have nothing else in common. Inheritance is covered in [Chapter 17](ch17-00-object-oriented-php.md).

## Conflicts between traits

A class can `use` several traits at once. If two of them define a method with the same name, PHP stops with a fatal error, and you have to choose:

```php,norun
<?php

class Report
{
    use LoggableTrait, TimestampableTrait {
        LoggableTrait::log insteadof TimestampableTrait;
        TimestampableTrait::log as logTimestampOnly;
    }
}
```

With `insteadof`, you choose which method to keep. With `as`, you give the other one a new name, so you can still call it. You will rarely need this syntax.

## Naming convention

You will see traits named both `Loggable` and `LoggableTrait` . This book adds the `Trait` suffix, so that you can tell them from interfaces. The two work well together: you can declare a `Loggable` interface and provide its code in a `LoggableTrait`. Choose one naming style and keep it in the whole project.
