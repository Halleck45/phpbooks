# Methods and Constructor Promotion

**A method is a function that lives inside a class.** You have already written one, `totalPrice()` on `Product`. The difference with an ordinary function is a variable called `$this`. This section explains it, then shows a shorter way to write a constructor.

## `$this`

**Inside a method, `$this` is the object the method was called on.** You use it to read or change the data of that instance:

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

    public function applyDiscount(float $percentage): void
    {
        $this->price -= $this->price * ($percentage / 100);
    }
}

$mug = new Product('Coffee mug', 8.50, 3);
$mug->applyDiscount(10);

echo $mug->price; // 7.65
```

`applyDiscount()` does not take the product as a parameter, because `$this` already is the product. Call `$mug->applyDiscount(10)`, and inside the method `$this` is `$mug`. Call the same method on another `Product`, and `$this` is that one instead.

<img src="images/ch05-this.png" alt="Two product crates side by side, $mug and $pen; a call to applyDiscount(10) sends an arrow labeled $this to the $mug crate only, whose price tag changes from 8.50 to 7.65 while the $pen crate stays untouched" width="560">

`$this` is always available inside any non-static method, and you do not have to declare it.

Try it: create a second product, `$pen = new Product('Pen', 1.10, 5);`, call `$mug->applyDiscount(10)`, then print `$pen->price`. The pen still costs 1.10.

## The constructor, the long way

Look at `Product`'s constructor again. It takes three parameters and copies each one into a property, on one line each. **You will write constructors like this so often that PHP has a shorter syntax for them.**

## Constructor property promotion

Since PHP 8, **adding a visibility keyword to a constructor parameter declares the property and assigns it:**

```php
<?php
declare(strict_types=1);

class Product
{
    public function __construct(
        public string $name,
        public float $price,
        public int $quantity,
    ) {
    }

    public function totalPrice(): float
    {
        return $this->price * $this->quantity;
    }
}

$mug = new Product('Coffee mug', 8.50, 3);
echo $mug->totalPrice(); // 25.5
```

You use this class exactly like the version at the top of the section: it has the same properties, the same types, and the same constructor signature. You no longer need the separate property declarations or the three assignments, and the constructor body is empty. **When you write `public string $name` as a parameter, you declare the property, give it a type, and store the argument in it.**

Use this syntax whenever a constructor only stores its arguments. The rest of the book does.

## `readonly` properties, briefly

You will often see one more keyword with promotion. **Mark a promoted property `readonly`, and it can be set once, during construction, and never reassigned:**

```php
<?php
declare(strict_types=1);

class Product
{
    public function __construct(
        public readonly string $name,
        public float $price,
        public int $quantity,
    ) {
    }
}

$mug = new Product('Coffee mug', 8.50, 3);
$mug->name = 'Travel mug'; // Error: Cannot modify readonly property Product::$name
```

A price can change, for example in `applyDiscount()`, but a product's name should not. With `readonly`, you write that rule in the class, and PHP enforces it.
