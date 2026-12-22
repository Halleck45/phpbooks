# Abstract Classes and Interfaces Revisited

With the classes from the previous section, you can write `new PaymentMethod()` and charge forty-two dollars to it, without any card or account. That makes no sense: you only wrote `PaymentMethod` so that other classes could extend it. **If you declare it `abstract`, PHP does not let you create an object from it.**

## An abstract class

```php
<?php
declare(strict_types=1);

abstract class PaymentMethod
{
    abstract public function charge(float $amount): string;

    protected function receipt(float $amount): string
    {
        return sprintf('$%.2f processed on %s', $amount, date('Y-m-d'));
    }
}

class CreditCard extends PaymentMethod
{
    public function __construct(private string $last4)
    {
    }

    public function charge(float $amount): string
    {
        return $this->receipt($amount) . " (card ending {$this->last4})";
    }
}
```

Two things changed. With `abstract class PaymentMethod`, `new PaymentMethod()` is now an error. And `charge()` became `abstract public function charge(float $amount): string;`, a signature with no body, exactly like an interface method. **Every non-abstract subclass must now implement `charge()`, or you get a fatal error.**

The class also has `receipt()`, a normal method that every subclass inherits. **In an abstract class, you can combine methods that subclasses must write with code that they share.** In an interface, you can only do the first.

<img src="images/ch17-blueprint-vs-badge.png" alt="On the left, an abstract class as a house under construction: a solid foundation labeled receipt() and dotted walls labeled charge() left for the subclass to fill in. On the right, an interface as a small Formattable badge pinned on three objects that have nothing else in common" width="600">

> [!TIP]
> `receipt()` is `protected`: visible to `PaymentMethod` and its subclasses, hidden from everyone else.

## Compared with an interface

Go back to the `Formattable` interface from [Chapter 11](ch11-01-interfaces.md):

```php
<?php
interface Formattable
{
    public function format(): string;
}
```

**An interface contains no method bodies**, so every class that implements `Formattable` writes its own `format()`.

Classes that have nothing else in common can implement the same interface: a `Product`, a `LogEntry` and an `HttpResponse`, for example. A class can also implement several interfaces, but it can only extend one class, and it then inherits everything from it: properties, methods, and constructor.

## Which one to use

Use an **abstract class** when the subclasses share some code, and each must also write its own version of some methods. In the example above, they share `receipt()` and each writes its own `charge()`.

Use an **interface** when you only need to know that a method exists. It is also the only choice when a class already extends another one.

You can also use both:

```php
<?php
declare(strict_types=1);

interface Formattable
{
    public function format(): string;
}

abstract class PaymentMethod implements Formattable
{
    abstract public function charge(float $amount): string;

    public function format(): string
    {
        return static::class;
    }
}
```

You can pass any payment method to a function that expects a `Formattable`. `static::class` is the name of the object's class, so `format()` returns `CreditCard` for a `CreditCard`.
