# Generic-Style Code with Docblocks and Static Analysis

Some languages have generics: with Java's `List<String>` or TypeScript's `Array<Product>`, the compiler refuses a value of the wrong type in the list. **PHP does not have generics.** You can declare a parameter as `array`, but you cannot declare what the array contains.

```php
<?php

function totalPrice(array $products): float
{
    $total = 0.0;
    foreach ($products as $product) {
        $total += $product->price;
    }
    return $total;
}
```

PHP accepts calls such as `totalPrice([1, 2, 3])` or `totalPrice(['not', 'products'])`, and you only see the problem when it runs `$product->price`. Try it: add `totalPrice([1, 2, 3]);` at the bottom of the file and read what PHP says.

## Docblocks and static analysis

**You can write what the array contains in a docblock comment, and check it with a static analysis tool, which reads your code without running it.**

```php
<?php

/**
 * @param Product[] $products
 */
function totalPrice(array $products): float
{
    $total = 0.0;
    foreach ($products as $product) {
        $total += $product->price;
    }
    return $total;
}
```

PHP ignores `@param Product[] $products`, because it is a comment. But you can run [PHPStan](https://phpstan.org/) or [Psalm](https://psalm.dev/), two static analysis tools, on your code. They check every call to `totalPrice()`, and report an error if you pass an array containing an `int`, or a `Refund` instead of a `Product`.

<img src="images/ch11-two-checkpoints.png" alt="A conveyor belt carrying boxes toward production passes two checkpoints: an inspector labeled PHPStan reads a sign saying @param Product[] and stops a banana, then a small elephant labeled php waves everything through" width="620">

You have to install the tool and run it yourself: PHP does not do this check.

## `@template`

Suppose you write a collection class that can hold any type, but only one type per collection. Both tools understand the `@template` annotation for this:

```php
<?php

/**
 * @template T
 */
final class TypedCollection
{
    /** @var T[] */
    private array $items = [];

    /**
     * @param T $item
     */
    public function add(mixed $item): void
    {
        $this->items[] = $item;
    }

    /**
     * @return T[]
     */
    public function all(): array
    {
        return $this->items;
    }
}
```

When you create a collection, write its type in a `@var` annotation:

```php,norun
<?php

/** @var TypedCollection<Product> $products */
$products = new TypedCollection();
$products->add(new Product('Keyboard', 49.90));
```

PHPStan then knows that `T` is `Product` for this variable, and reports an error if you `add()` anything else. The parameter is declared as `mixed`, so **PHP itself accepts any value: only the static analysis tool reads `@template T`.**

## In your projects

Install one of the two tools, and write a docblock for every `array` parameter to say what it contains. Many teams run PHPStan or Psalm automatically on every change, and refuse the change if the tool reports an error.
