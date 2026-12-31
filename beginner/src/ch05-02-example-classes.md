# An Example Program Using Classes

To see when a class helps, write the same small program twice, once with an array and once with a class.

## The problem, with loose arrays

You are building the start of a shop. Each product has a name, a price, and a quantity in the cart, and you need a line total. Here is the array version:

```php
<?php
declare(strict_types=1);

function lineTotal(array $product): float
{
    return $product['price'] * $product['quantity'];
}

$item = [
    'name' => 'Coffee mug',
    'price' => 8.50,
    'quantity' => 3,
];

echo lineTotal($item); // 25.5
```

It works, but PHP accepts a typo in a key:

```php
<?php

$item = [
    'name' => 'Coffee mug',
    'prise' => 8.50, // typo, silently different key
    'quantity' => 3,
];

echo lineTotal($item); // Warning: Undefined array key "price"
```

**You get the warning inside `lineTotal()`, far from where you made the mistake.** PHP could not know which keys `$item` was supposed to have, or that `price` had to be a number. As the shop grows (discounts, tax rates, stock levels), you use the same keys in more and more functions, and you can make the same typo in each of them.

## The same problem, with a class

```php
<?php
declare(strict_types=1);

class Product
{
    public string $name;
    public float $price;
    public int $quantity;

    public function __construct(string $name, float $price, int $quantity)
    {
        $this->name = $name;
        $this->price = $price;
        $this->quantity = $quantity;
    }

    public function totalPrice(): float
    {
        return $this->price * $this->quantity;
    }
}
```

**You describe what a product contains once, in the `Product` class.** To create one, you must give a name, a price, and a quantity, in that order, each with the declared type:

```php
<?php

$mug = new Product('Coffee mug', 8.50, 3);

echo $mug->totalPrice(); // 25.5
```

Try it: pass `'3'`, in quotes, as the quantity, in a file with `strict_types` on. PHP refuses with a `TypeError`.

<img src="images/ch05-logic-with-data.png" alt="Before and after: on the left, an $item box of loose tags and a distant lineTotal machine joined by a fraying string; on the right, a single Product suitcase with the tags printed on it and a totalPrice calculator built into the handle" width="600">

`totalPrice()` is now part of `Product`. **Wherever you have a `Product` in your code, you can call `$product->totalPrice()`.**

## Using it in a small program

A tiny cart, built from a handful of `Product` objects:

```php
<?php
declare(strict_types=1);

$cart = [
    new Product('Coffee mug', 8.50, 3),
    new Product('Notebook', 4.25, 2),
    new Product('Pen', 1.10, 5),
];

$total = 0.0;

foreach ($cart as $product) {
    echo "{$product->name}: \${$product->totalPrice()}\n";
    $total += $product->totalPrice();
}

echo "Total: \${$total}\n";
```

```console
$ php cart.php
Coffee mug: $25.5
Notebook: $8.5
Pen: $5.5
Total: $39.5
```

`$cart` is still an ordinary array. **Use an array for the list, and a class for each thing in the list.** You will do this for the rest of the book.
