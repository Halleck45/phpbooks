# Defining Shared Behavior with Interfaces

Suppose you need to print a human-readable summary of an object: an invoice line, a product, a log entry. You could give every class a `format()` method and hope that everyone uses the same name. **With an interface, PHP checks it for you.**

```php
<?php

interface Formattable
{
    public function format(): string;
}
```

An interface looks like a class with methods that have no body. `format(): string` is called a *signature*. **Any class that says it implements `Formattable` must have a public `format()` method returning a string**. If you leave the method out, or declare another return type, PHP stops with an error.

## Implementing it

In a class, write `implements`:

```php
<?php

readonly class Product
{
    public function __construct(
        public string $name,
        public float $price,
    ) {
    }
}

readonly class InvoiceLine implements Formattable
{
    public function __construct(
        private Product $product,
        private int $quantity,
    ) {
    }

    public function format(): string
    {
        $total = $this->product->price * $this->quantity;
        return sprintf('%dx %s, $%.2f', $this->quantity, $this->product->name, $total);
    }
}
```

If `format()` were missing, or declared to return an `int`, you would get a fatal error as soon as PHP loads the class. Try it: rename `format()` to `describe()` and run the file.

A class can implement more than one interface, separated by commas.

## Using the interface as a type

You can now write a function that accepts any `Formattable`:

```php
<?php

function printSummary(Formattable $item): void
{
    echo $item->format() . "\n";
}

printSummary(new InvoiceLine(new Product('Keyboard', 49.90), 2));
```

`printSummary()` only needs an object with a `format()` method. **If you add a `Refund` or a `ShippingFee` class later and implement `Formattable` on it, you can pass it to `printSummary()` without changing the function.**

<img src="images/ch11-interface-socket.png" alt="A wall socket labeled Formattable, with three differently shaped devices, InvoiceLine, Refund and ShippingFee, each ending in the same plug that fits it" width="560">

In the same way, you can plug a lamp or a laptop into a wall socket, as long as the plug has the right shape.

This also helps when you write tests, covered in [Chapter 12](ch12-00-testing.md). If `printSummary()` only accepted an `InvoiceLine`, you would have to build one, with its `Product`, to test the function. With `Formattable`, you can pass a small class written for the test.

## `instanceof`

Occasionally you need to ask, at runtime, whether an object satisfies an interface:

```php,norun
<?php

if ($item instanceof Formattable) {
    echo $item->format() . "\n";
}
```

Use this rarely. If you often need `instanceof` before a method call, declare the interface as the parameter's type instead.

## A note on naming

An interface with a single purpose often has a name ending in *-able*, such as `Formattable` here, or `Countable` and `Stringable`, which are built into PHP. PHP does not require it. You will use several of PHP's built-in interfaces in [Chapter 20](ch20-00-advanced-features.md).
