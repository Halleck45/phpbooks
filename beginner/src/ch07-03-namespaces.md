# Controlling Scope and Visibility with Namespaces

**A namespace is a prefix.** `App\Models\Product` is the class `Product` inside `App\Models`, the same way `/home/damien/notes.txt` is the file `notes.txt` inside `/home/damien`.

## Declaring a namespace

The `namespace` line is the first statement in a file. Only a comment or `declare(strict_types=1)` may come before it:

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

Everything declared in this file is now in `App\Models`: the `Product` class, and any class, interface or function you add below it. Its full name is `App\Models\Product`. Inside this file, and inside any other file that also opens with `namespace App\Models;`, plain `Product` still works, because **PHP resolves a bare name against the current namespace first.**

## Two classes with the same short name

Suppose your project uses a library with a `Collection` class, and you want a `Collection` class of your own, for a stamp-collecting app. Without namespaces, PHP would stop with a fatal error when it loads the second one.

With namespaces, you can have both:

```php
<?php

namespace App\Models;

class Collection
{
    // your Collection, entirely unrelated to anyone else's
}
```

```php
<?php

// Illuminate\Support\Collection, from a package you installed
namespace Illuminate\Support;

class Collection
{
    // their Collection
}
```

<img src="images/ch07-same-first-name.png" alt="Two characters who share the first name Collection but wear different name badges, App\Models on one and Illuminate\Support on the other, so nobody confuses them" width="560">

`App\Models\Collection` and `Illuminate\Support\Collection` are two different names. **You need namespaces because your project contains code from people who did not agree on names with you.** They also help you organize your code.

## Fully qualified names

You can always name a class by its full path, whatever namespace you are in. Write it out completely, with a leading backslash, and you have a *fully qualified name*:

```php
<?php

namespace App\Services;

function makeProduct(): \App\Models\Product
{
    return new \App\Models\Product('Keyboard', 49.00);
}
```

The leading backslash matters. Inside `App\Services`, a bare `Product` resolves relative to the current namespace: PHP looks for `App\Services\Product`, which does not exist. **A leading `\` says "start from the very top", the global namespace.**

<img src="images/ch07-leading-backslash.png" alt="A namespace tree with the global namespace at its root: from inside App\Services, the bare name Product only looks in the current branch and finds nothing, while \App\Models\Product climbs back to the root and follows the full path" width="560">

You need the same backslash for PHP's own built-in classes once your file has a namespace:

```php
<?php

namespace App\Services;

function now(): \DateTimeImmutable
{
    return new \DateTimeImmutable();
}
```

`DateTimeImmutable` has no namespace, like `Exception`, `ArrayObject` and most other built-in classes. From inside `App\Services`, you reach it with the leading backslash, or with the `use` keyword, covered in the next section.

## A note on functions and constants

Namespaces cover functions and constants too. `namespace App\Helpers;` followed by `function slugify(string $s): string { ... }` gives you `App\Helpers\slugify()`. **For a bare function or constant name, PHP falls back to the global namespace when no namespaced version exists.** That is why `strlen()` and `array_map()` keep working inside a namespaced file. PHP does not do this for classes: if the namespace of a class is wrong, PHP does not find it.
