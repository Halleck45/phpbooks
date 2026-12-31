# Passing by Value vs. by Reference

Copy a variable, change the copy, and the original stays put. That is PHP's default, and it has a name: **passing by value**. This section shows how to ask for something else, and how objects differ.

## Explicit references with `&`

Put `&` in front of a variable when you assign it, and the two names become one:

```php
<?php

$a = 10;
$b = &$a; // $b is now an alias for $a, not a copy of its value

$b = 20;

echo $a; // 20
```

After `$b = &$a`, **`$a` and `$b` are two labels stuck on the same box.** If you change the value through either label, you see the change through both.

<img src="images/ch04-two-labels.png" alt="A single box holding the value 20, with two labels stuck on it, $a and $b: a reference is a second name for the same storage" width="340">

The same `&` works on a function parameter:

```php
<?php
declare(strict_types=1);

function addTax(array &$prices): void
{
    foreach ($prices as $key => $price) {
        $prices[$key] = round($price * 1.2, 2);
    }
}

$cart = ["book" => 10.00, "pen" => 2.00];
addTax($cart);

var_dump($cart); // book => 12.00, pen => 2.40, modified in place
```

Compare this with the `addTax()` of the [previous section](ch04-01-copy-on-write.md): same body, but the `&` before `$prices` changes everything for the caller. Without it, the function works on its own copy. With it, `$prices` inside the function is another name for `$cart`. **A reference parameter lets a function modify the caller's variable in place.** PHP's built-in `sort()` works like this: it rearranges your array and does not return a new one.

> [!WARNING]
> Use `&` rarely. When you read a call to a function, you cannot see that it changes your variable: you have to look at the function's signature. Use it when changing the variable is the purpose of the function (sorting, for example), and return a value everywhere else.

## Objects are not copied

Read this part slowly, because it surprises many people the first time.

When you assign an object to a variable, pass it to a function, or store it in an array, PHP does not duplicate it, as it would an array. **Every variable that "holds" an object really holds a handle to the one instance living in memory.** When you copy the variable, you copy the handle, and both handles lead to the same object.

```php
<?php
declare(strict_types=1);

class Cart
{
    public array $items = [];
}

$cartA = new Cart();
$cartA->items[] = "book";

$cartB = $cartA; // NOT a copy, $cartB points at the same Cart instance
$cartB->items[] = "pen";

var_dump($cartA->items); // ["book", "pen"], both items show up here too
var_dump($cartB->items); // ["book", "pen"]
```

If `class` and `new` are new to you, [Chapter 5](ch05-00-classes.md) explains them properly. For now, read `new Cart()` as "make one cart" and `->items` as "its list of items".

`$cartB = $cartA` looks like `$copy = $original` did with arrays, but here there is only one `Cart`, and both `$cartA` and `$cartB` lead to it. If you add a pen through one, you see it through the other.

<img src="images/ch04-arrays-copy-objects-alias.png" alt="Side by side: two array variables are two separate boxes with the same content, while two object variables are two name tags tied to the same shopping cart" width="600">

When a function changes something you did not expect, check first whether you passed it an object.

> Assigning an array gives you a copy. Assigning an object gives you a second handle to the same object.

The same happens when you pass an object to a function. The function receives a handle to the same instance, so the caller sees every change, without any `&`:

```php
<?php
declare(strict_types=1);

function addItem(Cart $cart, string $item): void
{
    $cart->items[] = $item; // this mutates the caller's actual Cart
}

$cart = new Cart();
addItem($cart, "notebook");

var_dump($cart->items); // ["notebook"], visible outside the function, no & needed
```

You will hear people say that objects are "passed by reference", but that is not quite right: inside the function you can still reassign `$cart` to a different object without affecting the caller's variable. Try it: make `$cart = new Cart();` the first line of `addItem()`. The notebook now goes into a cart nobody else holds, and the caller's `$cart->items` stays empty.

## Copying an object with `clone`

When you want a second, independent `Cart` that starts with the same items, use `clone`:

```php
<?php
declare(strict_types=1);

$cartA = new Cart();
$cartA->items[] = "book";

$cartB = clone $cartA; // a genuine, separate copy
$cartB->items[] = "pen";

var_dump($cartA->items); // ["book"], untouched
var_dump($cartB->items); // ["book", "pen"]
```

**`clone` creates a new object with the same property values.** You can then change one without changing the other. Note that `clone` only copies one level deep. If one of `Cart`'s properties were itself an object rather than a plain array, the clone and the original would still share that nested object. You can change this by writing a `__clone()` method in the class. Classes start in [Chapter 5](ch05-00-classes.md).
