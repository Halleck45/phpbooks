# The Language in 2026

To know whether you would want to write PHP for a few years, you have to read some. **PHP today is an object-oriented, garbage-collected language with declared types enforced at runtime at function and property boundaries, with enums, immutability, closures, attributes and a package manager.** The examples below give the version that introduced each construct younger than 2022, so you know what a given project can use.

## One complete example

```php
<?php
declare(strict_types=1);

enum Status: string
{
    case Draft = 'draft';
    case Published = 'published';
    case Archived = 'archived';

    public function isVisible(): bool
    {
        return $this === self::Published;
    }
}

final readonly class Article
{
    public function __construct(
        public string $title,
        public Status $status,
        public ?\DateTimeImmutable $publishedAt = null,
    ) {
    }

    public function publish(\DateTimeImmutable $at): static
    {
        return new static($this->title, Status::Published, $at);
    }
}

function summary(Article ...$articles): string
{
    $visible = array_filter($articles, fn (Article $a): bool => $a->status->isVisible());
    $titles = array_map(fn (Article $a): string => $a->title, $visible);

    return match (count($titles)) {
        0 => 'nothing published',
        1 => $titles[array_key_first($titles)],
        default => implode(', ', $titles),
    };
}

$draft = new Article(title: 'Benchmarks', status: Status::Draft);
$live = $draft->publish(new \DateTimeImmutable('2026-09-01'));

echo summary($draft, $live), PHP_EOL;   // Benchmarks
echo $draft->status->value, PHP_EOL;    // draft
```

Read it the way you would read a pull request. `declare(strict_types=1)` switches the file to strict typing, so a string passed where an `int` is declared throws a `TypeError` instead of being converted; the switch works per file, and a project turns it on in every one. The `enum` is a real enumeration, a closed set of singleton objects that can carry methods and a backing value. The `readonly` class (PHP 8.2) makes every property immutable after construction, and its constructor declares and assigns those properties in one place.

The rest of the syntax you already know from elsewhere: named arguments at the call site, `?` for nullable types, `static` as a return type, `fn` for one-line closures, and a `match` that compares strictly, never falls through and throws when no arm matches.

Every boundary in the example is typed, though the language does not require that. A read of an undefined variable is a warning in PHP 8, and the static analysers turn it into an error. The `$` sigil on variables and the `->` arrow for member access are the two pieces of syntax that look foreign if you come from another language, and you will get used to them quickly.

## The recent additions

With the last two releases, developers write some things differently, and you will see these additions in projects on PHP 8.4 or later.

```php
// PHP 8.4
final class Money
{
    public function __construct(
        public private(set) int $cents,
        public string $currency,
    ) {
    }

    public string $formatted {
        get => number_format($this->cents / 100, 2) . ' ' . $this->currency;
    }
}

$price = new Money(1999, 'EUR');
echo $price->formatted, PHP_EOL;     // 19.99 EUR
$price->cents = 5;                   // Error: Cannot modify private(set) property Money::$cents
```

`public private(set)` is asymmetric visibility (PHP 8.4): the property is read from anywhere and written only from inside the class, which removes most of the getters a Java or C# developer expects to write. The `get` block under `$formatted` is a property hook (PHP 8.4), logic attached to a property without changing its call sites, and that removes most of the rest. The pipe operator (PHP 8.5) chains functions left to right:

```php
// PHP 8.5
$slug = '  Hello, World  '
    |> trim(...)
    |> strtolower(...)
    |> (fn (string $s): string => preg_replace('/[^a-z0-9]+/', '-', $s))
    |> (fn (string $s): string => trim($s, '-'));

echo $slug, PHP_EOL;   // hello-world
```

The `trim(...)` form is a first-class callable (PHP 8.1), a reference to a function as a value, with the arity checked by the engine. Add attributes, structured metadata read by reflection and used by every framework for routing, validation and mapping, and you have the constructs you will meet most in a codebase started after 2024.

<img src="images/ch05-two-listings.png" alt="Two code listings side by side on a desk, seen from above. The left one is on yellowed paper, dense, with a few coffee stains and wavy underlines. The right one is on a clean white sheet, shorter, with clear indentation and a few type annotations highlighted. A small elephant reads the right-hand sheet with a pen in hand" width="560">

## What the type system does and does not do

**Types are declared on parameters, return values, properties and class constants, and the engine enforces them at runtime.** Union types (`int|string`), intersection types (`Countable&Traversable`), nullable types, `never`, `mixed` and enums are all part of the language. A type error is an exception, not a warning, and in strict mode there is no implicit coercion between scalars, except the widening of an `int` into a `float`.

**There are no generics in the language.** A `list<Order>` cannot be expressed in a signature; the parameter is `array`. Developers use a docblock syntax for this, which both static analysers, PHPStan and Psalm, understand and enforce. `@param list<Order> $orders` is checked at analysis time, in the editor and in continuous integration, along with template types, conditional types and shape types richer than anything the language itself can express, so on a typed PHP project the team runs an analyser at its strictest level on every build and treats its output as compiler errors. You will have to decide whether that is an acceptable substitute for generics in the language.

The other absence comes from the runtime rather than the language: no threads in userland and no built-in event loop. [Concurrency](ch04-concurrency.md) describes what exists instead.

## The standard library

`strpos` sits next to `str_replace`, `array_key_exists` next to `in_array`, and some functions take the needle first while others take the haystack. That inconsistency is historical, and it will stay. Since PHP 8.0 new functions follow one naming scheme (`str_contains`, `array_is_list`, `array_find`), internal functions throw `TypeError` and `ValueError` on bad input instead of returning `false`, and an editor with a PHP language server completes the names for you. The second wart is that strings are byte sequences: `strlen('é')` is 2, and text handling goes through the `mb_` family.

> The limit: the engine checks types at runtime, at the boundaries of functions and properties. It does not check expressions or the contents of an array, so a team that wants those guarantees before running the code needs a static analyser.

## What to verify yourself

Install PHP 8.5 (your package manager, or the official Docker image `php:8.5-cli`), paste the first example into a file and run it with `php file.php`. Then break it: pass a string where the `Status` enum is expected, remove `strict_types`, write a `match` over the enum and leave a case out, then call it with that case. You will read these error messages often, so check whether they are clear to you. For the type system, run PHPStan or Psalm at its strictest level on any open-source PHP project of a size you care about, and read the first twenty findings; they show you what the analyser catches that the engine does not.
