# Organizing a Multi-File Project

You can declare a namespace and import from one, but PHP does not know yet which file contains `App\Models\Product`. This section shows how PHP projects usually organize their files.

## One class, one file

**One class, interface, trait or enum per file, and the file is named after it, exactly, including case.** Put `Product` in `Product.php`: `product.php` would be wrong, and so would a `models.php` with three classes in it. PHP does not enforce this, but PHP projects follow it, and Composer's autoloader relies on it.

As soon as you have more than a handful of classes, this helps you too: you can find any class from its name.

## A folder that mirrors the namespace

The second half of the convention: **the folder tree mirrors the namespace tree.** A small project might look like this:

```console
$ find src -type f
src/Models/Product.php
src/Models/Category.php
src/Services/Cart.php
src/Services/PricingCalculator.php
```

<img src="images/ch07-mirror-tree.png" alt="The src/ folder tree and the App namespace tree drawn side by side as mirror images: src/Models/Product.php reflects App\Models\Product, src/Services/Cart.php reflects App\Services\Cart" width="600">

And the namespace inside each file matches its path under `src/`:

```php
<?php

declare(strict_types=1);

namespace App\Models;

class Product
{
    public function __construct(
        public readonly string $name,
        public readonly float $price,
    ) {
    }
}
```

```php
<?php

declare(strict_types=1);

namespace App\Models;

class Category
{
    public function __construct(
        public readonly string $name,
    ) {
    }
}
```

```php
<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Product;

class Cart
{
    /** @var Product[] */
    private array $items = [];

    public function add(Product $product): void
    {
        $this->items[] = $product;
    }

    public function total(): float
    {
        return array_sum(array_map(
            fn (Product $product) => $product->price,
            $this->items,
        ));
    }
}
```

`App\Models\Product` sits at `src/Models/Product.php`. `App\Services\Cart` sits at `src/Services/Cart.php`. There is no folder called `App`: the `App` prefix stands for `src/` itself. You declare this in the next section.

## Putting it together from an entry point

With that layout in place, an entry-point script (say `public/index.php`, or a one-off command you run with `php run.php`) imports what it needs:

```php,norun
<?php

declare(strict_types=1);

require __DIR__ . '/vendor/autoload.php';

use App\Models\Product;
use App\Services\Cart;

$cart = new Cart();
$cart->add(new Product('Keyboard', 49.00));
$cart->add(new Product('Mouse', 25.00));

echo $cart->total() . "\n";
```

You do not `require` `Product.php` or `Cart.php`, only `vendor/autoload.php`, as in [Hello, Composer!](ch07-01-hello-composer.md). For this to work, you need a few lines of configuration that connect the `App\` prefix to the `src/` folder. Once you have added them, this script prints `74`.
