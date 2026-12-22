# Implementing a Classic OOP Design Pattern

A design pattern is a common way to organize code for a given problem, with a name that developers know. **With your `PaymentMethod` classes, you have already written most of the Strategy pattern.** This section adds the rest.

## The idea

Suppose you can do something in several ways: charge a payment, sort a list, or calculate a discount. You declare an interface for it, and write one class for each way, called a strategy. Thanks to the polymorphism from [earlier in this chapter](ch17-01-inheritance-and-polymorphism.md), you can use any of them in the same place. **You then write one more class, called the context, which holds a strategy and calls it.** You can replace the strategy at any time.

<img src="images/ch17-strategy-socket.png" alt="A Checkout device with a single socket shaped for a PaymentMethod, and two plugs of that shape, CreditCard and PayPal, being swapped in and out" width="560">

## Building it

Here, `PaymentMethod` is an interface, because the payment methods do not share any code (see [the previous section](ch17-02-abstract-classes.md)):

```php
<?php
declare(strict_types=1);

interface PaymentMethod
{
    public function charge(float $amount): string;
}

final class CreditCard implements PaymentMethod
{
    public function __construct(private string $last4)
    {
    }

    public function charge(float $amount): string
    {
        return sprintf('Charged $%.2f to card ending %s.', $amount, $this->last4);
    }
}

final class PayPal implements PaymentMethod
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

These are the same two classes as earlier in the chapter, with an interface instead of a parent class. Now the context:

```php
<?php
declare(strict_types=1);

final class Checkout
{
    public function __construct(private PaymentMethod $paymentMethod)
    {
    }

    public function setPaymentMethod(PaymentMethod $paymentMethod): void
    {
        $this->paymentMethod = $paymentMethod;
    }

    public function complete(float $amount): void
    {
        echo $this->paymentMethod->charge($amount) . "\n";
    }
}
```

`Checkout` holds a `PaymentMethod`, and `complete()` calls its `charge()` method. **You do not need an `if` to check whether it is a card or a PayPal account.**

## Changing the strategy

```php
<?php
$checkout = new Checkout(new CreditCard('4242'));
$checkout->complete(42.00);

$checkout->setPaymentMethod(new PayPal('damien@example.com'));
$checkout->complete(19.99);
```

```console
$ php checkout.php
Charged $42.00 to card ending 4242.
Charged $19.99 via PayPal account damien@example.com.
```

You call `complete()` twice on the same object, and change the payment method in between with `setPaymentMethod()`. Without this pattern, you would write `if ($type === 'credit_card')` inside `Checkout`, and add a branch for each new payment method. With it, you write one new class, and `Checkout` does not change.

Try it: write `BankTransfer`, pass it to `setPaymentMethod()`, and complete a third payment. You do not have to change `Checkout`.

The Strategy pattern has these three parts: an interface, the classes that implement it, and a context that uses one of them. You will find it in many libraries, sometimes under other names.
