# Referring to Code with the `use` Keyword

If you write `\App\Models\Product` every time you need a `Product`, your code becomes long and hard to read. **With the `use` keyword, you import a name once, at the top of a file, and use the short name in the rest of that file.**

## Basic imports

```php
<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Product;

function makeProduct(string $name, float $price): Product
{
    return new Product($name, $price);
}
```

One `use` line, and `Product` means `App\Models\Product` until the end of the file. `use` statements sit directly under the `namespace` declaration, before anything else.

<img src="images/ch07-use-sticky-note.png" alt="A source file drawn as a sheet of paper with a sticky note at the top reading Product = App\Models\Product, and the short name Product used in the code below it" width="520">

Think of it as a sticky note on the first page: "when I say Product, I mean App\Models\Product". **Importing a class in one file has no effect on any other file**, so every file that needs `Product` repeats the same `use` line. That is normal.

## Aliasing with `as`

Sometimes the short name is taken. Two packages both export a `Collection`, or a library picked a name that reads badly in your code. `use ... as` renames the import, for this file only:

```php
<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Product;
use App\Models\Product as ProductModel;
use Vendor\Ecommerce\Product as ExternalProduct;

function convert(ExternalProduct $external): ProductModel
{
    return new ProductModel($external->title, $external->cost);
}
```

Outside this file, `App\Models\Product` and `Vendor\Ecommerce\Product` keep their names.

## Importing several names at once

When you import several classes from the same namespace, you can group them:

```php
<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\{Product, Category, Warehouse};
```

This means exactly the same as three separate `use` lines. Some teams prefer one import per line, because it is easier to read in a diff. Choose one style and keep it in the whole project.

## Importing functions and constants

To import a namespaced function or constant, write `use function` or `use const`:

```php,norun
<?php

declare(strict_types=1);

namespace App\Services;

use function App\Helpers\slugify;
use const App\Helpers\DEFAULT_LOCALE;

$slug = slugify('Hello, Composer!');
```

You met this form at the start of the chapter, in [Hello, Composer!](ch07-01-hello-composer.md): `use function Termwind\render;`.

## What `use` does not do

A `use` statement only gives you a short name. It does not load the file, and it does not change the class, function or constant. PHP loads the file through the autoloader when you use the class. The next section shows where to put your files so that the autoloader can find them.
