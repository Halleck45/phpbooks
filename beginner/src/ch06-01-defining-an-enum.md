# Defining an Enum

## Pure enums

Here are the four suits as an enum:

```php
<?php
declare(strict_types=1);

enum Suit
{
    case Hearts;
    case Diamonds;
    case Clubs;
    case Spades;
}

$card = Suit::Hearts;

var_dump($card);          // enum(Suit::Hearts)
var_dump($card === Suit::Hearts); // true
```

`enum` opens the definition the way `class` does, and each `case` line declares one of the allowed values. **An enum is a type with a fixed, closed list of values, and those values are called cases.** `Suit::Hearts` is written like a class constant: you reach a case through the enum's name.

`Suit::Hearts` is a single, unique value. There is exactly one in your whole program, however many variables point at it, so you can compare cases with `===`.

<img src="images/ch06-suit-singleton.png" alt="Four playing cards pinned to a board, one per suit, with three variable labels all tied by strings to the same Hearts card" width="480">

A parameter typed `Suit` only accepts one of the four cases:

```php
<?php
declare(strict_types=1);

function describe(Suit $suit): string
{
    return "You drew a {$suit->name}.";
}

echo describe(Suit::Spades); // You drew a Spades.
```

Every case carries a built-in `->name` property: the identifier you declared it with, as a string. Use it for logging, for example, but compare the cases themselves in your program's logic.

Try it: call `describe('Spades')` with a plain string and read the `TypeError`.

## Backed enums

The cases of a pure enum have no string or number attached. When you save an order in a database, or send it as JSON to another program, you need one: `'shipped'` for `Status::Shipped`, for example. **In a backed enum, you give every case a string or an integer value.**

```php
<?php
declare(strict_types=1);

enum Status: string
{
    case Pending = 'pending';
    case Shipped = 'shipped';
    case Cancelled = 'cancelled';
}

$status = Status::Shipped;

echo $status->value; // shipped
```

`: string` after the name says the enum is backed by strings, and from then on every case must declare its value: PHP checks that when it reads the definition. Integers work the same way (`enum Status: int`). Strings are easier to read: you understand `'shipped'` in a database row, but you have to look up what `2` means.

To go from a value to a case, use one of two methods:

```php
<?php

$status = Status::from('shipped');   // Status::Shipped
echo $status->name;                  // Shipped

$status = Status::tryFrom('bogus');  // null, no matching case
var_dump($status);
```

`from()` converts a value into the matching case and throws a `ValueError` if nothing matches. `tryFrom()` returns `null` instead. To choose between them, ask where the value comes from. If an unknown value can only mean a bug in your own code, use `from()`. If it arrives from user input or an external API, an invalid status is a normal situation, so use `tryFrom()` and handle the `null`.

<img src="images/ch06-backed-bridge.png" alt="A database and a JSON document on the outside sending the raw string shipped through a gate labeled from() and tryFrom() into the program, where it becomes the case Status::Shipped; an unknown value bogus is turned back with a null" width="600">

## Enums can have methods

You can add methods to an enum, as in a class:

```php
<?php
declare(strict_types=1);

enum Status: string
{
    case Pending = 'pending';
    case Shipped = 'shipped';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            Status::Pending => 'Awaiting shipment',
            Status::Shipped => 'On its way',
            Status::Cancelled => 'Order cancelled',
        };
    }
}

echo Status::Shipped->label(); // On its way
```

`label()` works like any method from [Chapter 5](ch05-03-methods.md): inside it, `$this` is the case the method was called on. **You keep the labels in one place, next to the cases**, so you do not repeat `if ($status === 'shipped')` checks in several files.

The `match` inside `label()` compares `$this` against each case and returns the text beside the one that fits. The next section explains it in detail.
