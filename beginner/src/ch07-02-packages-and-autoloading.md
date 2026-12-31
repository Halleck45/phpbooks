# Packages and Autoloading

`composer require` puts a package in `vendor/`, and `require 'vendor/autoload.php'` makes every class in it available. This section explains how the second part works.

## Without autoloading

Suppose you have a `Cart` class in one file, a `Product` class in another, and a script that needs both:

```php,norun
<?php

require 'Product.php';
require 'Cart.php';

$product = new Product('Keyboard', 49.00);
$cart = new Cart();
$cart->add($product);
```

With two classes, you write two `require` lines. **With forty classes from a dozen packages, you would have to write forty lines, in the right order**, and update them each time a file is renamed.

<img src="images/ch07-require-pile.png" alt="Before and after: a script whose top is buried under a tall pile of require lines, next to the same script with a single require of vendor/autoload.php" width="600">

## `spl_autoload_register()`

**With `spl_autoload_register()`, you give PHP a function to call the first time it meets a class name it does not know.** In that function, you can find the file and load it:

```php,norun
<?php

spl_autoload_register(function (string $className): void {
    $file = __DIR__ . '/' . $className . '.php';

    if (file_exists($file)) {
        require $file;
    }
});

$cart = new Cart(); // Cart.php is loaded automatically, on first use
```

`new Cart()` runs, PHP has never heard of `Cart`, so it calls your function with the string `'Cart'`. The function builds a path, finds `Cart.php` and requires it. The class now exists, and PHP creates the object. Try it: put a `Cart` class in `Cart.php` next to this script, run it, then rename the file and run it again.

<img src="images/ch07-autoloader-librarian.png" alt="Autoloading as a library counter: the program asks for Cart, the autoloader walks to the shelf, finds the file Cart.php and brings it back" width="600">

Before Composer, projects wrote their own version of this, each with its own rules. Composer now does it for you, with the same rules for every package.

## What Composer generates

Every `composer install` or `composer require` regenerates the files in `vendor/composer/`. One of them, `autoload_psr4.php`, is a plain PHP array mapping namespace prefixes to directories. `vendor/autoload.php` builds one autoloader from that map and registers it with `spl_autoload_register()`.

**Each package declares, in its own `composer.json`, which namespace prefix lives in which directory.** Here is what that declaration looks like (you will write one for your own project in [PSR-4](ch07-06-psr4.md)):

```json
{
    "autoload": {
        "psr-4": {
            "App\\": "src/"
        }
    }
}
```

## Why you need namespaces for this

**Class names must be unique across every package installed in your project.** If you had a `Product` in your own code and another one in an e-commerce package, PHP would not know which `Product.php` to load.

With namespaces, each class has a longer, unique name: `App\Models\Product` for yours, `Vendor\Ecommerce\Product` for the other. The next section shows how to write them.
