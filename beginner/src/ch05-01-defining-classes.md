# Defining and Instantiating Classes

A class is a blueprint. It says what data an object of that kind holds and, later on, what it can do. **You ask PHP to build an object from it with `new`.**

## Defining a class

```php
<?php
declare(strict_types=1);

class Rectangle
{
    public float $width;
    public float $height;
}
```

`class Rectangle { ... }` declares the blueprint. Inside it, `public float $width;` declares a **typed property**: a named slot every `Rectangle` will have, with a type PHP enforces each time something is assigned to it. It is the same type declaration you have been putting on function parameters since [Chapter 3](ch03-02-data-types.md), applied to a piece of data inside an object.

## Instantiating a class

**`new` builds an actual object from the blueprint. That object is called an instance:**

```php
<?php

$rect = new Rectangle();
$rect->width = 10.0;
$rect->height = 4.0;

echo $rect->width;  // 10
echo $rect->height; // 4
```

`new Rectangle()` hands you a real `Rectangle`, with its own `$width` and `$height`, and `$rect` holds it. **The `->` arrow reaches into an object to read or write one of its properties.** It is the equivalent of `[]` on an array.

<img src="images/ch05-blueprint-instances.png" alt="A blueprint sheet titled Rectangle with two empty slots, width and height, and two arrows labeled new leading to two separate rectangles below, one wide with the values 10 and 4, one square with the values 3 and 3" width="560">

Build a second `Rectangle`, and you get a separate object with its own values:

```php
<?php

$rect2 = new Rectangle();
$rect2->width = 3.0;
$rect2->height = 3.0;

echo $rect->width;  // 10, untouched by $rect2
echo $rect2->width; // 3
```

In [Chapter 4](ch04-02-references.md), two variables shared the same object after `$a = $b`. Here, `$rect` and `$rect2` come from two separate `new` calls, so they are two separate instances. **Every `new` builds a new object.**

## Constructing with `__construct`

You can set each property by hand after `new`, but it is easy to forget one. PHP has a special method for this. **PHP calls `__construct()` automatically when you create an object**, so you can set every property there:

```php
<?php
declare(strict_types=1);

class Rectangle
{
    public float $width;
    public float $height;

    public function __construct(float $width, float $height)
    {
        $this->width = $width;
        $this->height = $height;
    }
}

$rect = new Rectangle(10.0, 4.0);

echo $rect->width;  // 10
echo $rect->height; // 4
```

Whatever you pass to `new Rectangle(...)` goes straight to `__construct()`. Inside it, `$this` is the object being built: `$this->width = $width` takes the incoming parameter and stores it in the object's own `$width` slot. [Methods and Constructor Promotion](ch05-03-methods.md) explains `$this` further, and shows a much shorter way to write this constructor.

## Visibility: `public`, `private`, `protected`

Every property and method has a **visibility**, and so far everything has been `public`: reachable from anywhere, including code that has nothing to do with the class. You often want to restrict that. **Mark a property `private`, and only code inside the class can touch it:**

```php
<?php
declare(strict_types=1);

class Rectangle
{
    private float $width;
    private float $height;

    public function __construct(float $width, float $height)
    {
        $this->width = $width;
        $this->height = $height;
    }
}

$rect = new Rectangle(10.0, 4.0);
echo $rect->width; // Error: Cannot access private property Rectangle::$width
```

<img src="images/ch05-visibility.png" alt="A house labeled Rectangle with two locked safes inside, width and height, a closed door marked private, and one open service window marked public where the value 10 is handed out to a visitor" width="360">

Once `$width` is private, code outside the class can only read or change it through the methods you write in `Rectangle`. In those methods, you can check that a width is valid. Try it: add `public function width(): float { return $this->width; }` to the class and call `$rect->width()`. You can read the value again, but still not change it.

`protected` sits in between: hidden from the outside, visible to any class that later extends this one. You will need it for inheritance, in [Chapter 17](ch17-00-object-oriented-php.md).

> [!TIP]
> Default to `private`. Make a property `public` only when you have a specific reason, and write a method when outside code needs access.
