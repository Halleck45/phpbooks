# Classes, Inheritance, and Polymorphism

A shop takes credit cards and PayPal, and will soon take bank transfers. Each one charges money in its own way, but they are all ways to pay. **With inheritance, you write what several classes have in common once, and only the differences in each class.**

## `extends` and method overriding

A class builds on another with `extends`, inheriting its properties and methods and replacing whichever ones need to behave differently:

```php
<?php
declare(strict_types=1);

class PaymentMethod
{
    public function charge(float $amount): string
    {
        return sprintf('Charged $%.2f.', $amount);
    }
}

class CreditCard extends PaymentMethod
{
    public function __construct(private string $last4)
    {
    }

    public function charge(float $amount): string
    {
        $base = parent::charge($amount);
        return $base . " (card ending {$this->last4})";
    }
}
```

Read `class CreditCard extends PaymentMethod` as "a credit card is a payment method". **Everything `PaymentMethod` knows how to do, `CreditCard` knows too, without writing a line.** The one method `CreditCard` defines for itself is `charge()`, and since the parent already has a `charge()`, the child's version takes its place. That is called overriding.

<img src="images/ch17-family-tree.png" alt="A family tree of classes: PaymentMethod at the top with its charge() method, CreditCard and PayPal below it, each with its own charge(), and a curved arrow from CreditCard's charge() back up to the parent's, labeled parent::" width="560">

Now look at the first line of the override. `parent::charge($amount)` calls the parent's original `charge()`, the very method that was just replaced, and adds to its result. **Use `parent::` when you want to add something to what the parent does.** The parent formats the amount, and `CreditCard` adds the last four digits. Without `parent::`, you would have to copy the `sprintf()` line into `CreditCard`.

## A second subclass

Add another payment method the same way, with a `charge()` that does something else entirely:

```php
<?php
declare(strict_types=1);

class PayPal extends PaymentMethod
{
    public function __construct(private string $email)
    {
    }

    public function charge(float $amount): string
    {
        return sprintf('Charged $%.2f via PayPal account %s.', $amount, $this->email);
    }
}
```

`PayPal` never calls `parent::charge()`. **A subclass may keep the parent's behavior, add to it, or replace it completely.**

## Polymorphism

You can write a function that accepts a `PaymentMethod`, and pass it an object of any subclass:

```php
<?php
declare(strict_types=1);

function processPayment(PaymentMethod $method, float $amount): void
{
    echo $method->charge($amount) . "\n";
}

$methods = [
    new CreditCard('4242'),
    new PayPal('damien@example.com'),
];

foreach ($methods as $method) {
    processPayment($method, 42.00);
}
```

```console
$ php payments.php
Charged $42.00. (card ending 4242)
Charged $42.00 via PayPal account damien@example.com.
```

`processPayment()` does not mention `CreditCard` or `PayPal`. **When it calls `$method->charge($amount)`, PHP runs the `charge()` of the object you passed.** This is called polymorphism.

<img src="images/ch17-one-slot.png" alt="A mailbox labeled processPayment() with a single slot shaped for a PaymentMethod, and three envelopes lining up for it: a credit card, a PayPal account, and a third one still unknown" width="560">

If you add a `BankTransfer` class that extends `PaymentMethod` next month, you will not have to change `processPayment()` or the loop.

Try it: write `BankTransfer`, add `new BankTransfer()` to the `$methods` array, and run again.

You did the same with an interface in [Chapter 11](ch11-01-interfaces.md). The next section helps you choose between the two.
