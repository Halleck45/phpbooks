# Concise Control Flow with `match` and `?->`

This section covers values that may be `null`, and then `match` without enums.

## The nullsafe operator

`null` means "no value here", as [Data Types](ch03-02-data-types.md) put it, and `->` reaches into an object for a property or a method, as in [Chapter 5](ch05-01-defining-classes.md). What happens when you use `->` on something that might be `null`?

```php
<?php
declare(strict_types=1);

class Address
{
    public function __construct(
        public string $city,
    ) {
    }
}

class Customer
{
    public function __construct(
        public string $name,
        public ?Address $address = null,
    ) {
    }
}

$customer = new Customer('Ada');

echo $customer->address->city; // Error: Attempt to read property "city" on null
```

Ada has no address on file, so `$customer->address` is `null`, and reaching one step further with `->city` does not work. You can check for `null` first:

```php
<?php

$city = null;
if ($customer->address !== null) {
    $city = $customer->address->city;
}

echo $city ?? 'No address on file';
```

With more levels, such as `$order->customer->address->city`, you would need one check per level.

**The nullsafe operator, `?->`, is a shorter way to write this check:**

```php
<?php
declare(strict_types=1);

$city = $customer->address?->city;

echo $city ?? 'No address on file';
```

If the value on the left of `?->` is `null`, the whole expression is `null`, without any error, and you can use `??` to replace it. If it is not `null`, `?->` behaves exactly like `->`. In a longer chain, `$order?->customer?->address?->city` stops at the first `null` it meets and gives `null` for the entire expression, without trying the accesses after it.

<img src="images/ch06-nullsafe-chain.png" alt="A chain of three links, order, customer and address, leading to city; the address link is missing and, instead of breaking, the chain hands back a single null" width="600">

> [!WARNING]
> `?->` is for values that may legitimately be absent: an optional address, a related record that may not exist yet. If a value should always be there, use `->`, so that you get an error when it is missing.

## Replacing a long `if`/`elseif` chain with `match`

You can use `match` without enums. **It can replace any `if`/`elseif` chain that checks one value against several known possibilities.** Here is such a chain:

```php
<?php
declare(strict_types=1);

function shippingCost(string $countryCode): float
{
    if ($countryCode === 'US') {
        return 5.00;
    } elseif ($countryCode === 'CA') {
        return 7.50;
    } elseif ($countryCode === 'FR' || $countryCode === 'DE') {
        return 9.00;
    } else {
        return 15.00;
    }
}
```

The same function as a `match`:

```php
<?php
declare(strict_types=1);

function shippingCost(string $countryCode): float
{
    return match ($countryCode) {
        'US' => 5.00,
        'CA' => 7.50,
        'FR', 'DE' => 9.00,
        default => 15.00,
    };
}
```

It is shorter, and you see at a glance that every arm compares the same value.

<img src="images/ch06-chain-vs-table.png" alt="Before and after: a winding staircase of if and elseif questions on the left, and the same decisions laid out as a flat four-row table on the right" width="600">

As a rule of thumb, use `if`/`elseif` when each condition checks something different, such as a range and then a combination of two flags. Use `match` when you ask "which one of these known values is it?"
