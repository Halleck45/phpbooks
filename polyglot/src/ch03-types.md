# Types

**PHP is dynamically typed, and every type you write down is checked at runtime.** Java checks types at compile time and TypeScript erases them; PHP checks them on each call, including in production. If a parameter is declared `int` and the argument cannot be accepted as one, the call throws a `TypeError`. What PHP accepts as an `int` depends on a per-file switch, `strict_types`.

## The types you can write

```php
<?php
declare(strict_types=1);

function describe(int|float $n, ?string $label, bool $verbose = false): string
{
    return ($label ?? 'value') . ': ' . $n . ($verbose ? ' (verbose)' : '');
}

echo describe(3, null), PHP_EOL;          // value: 3
echo describe(2.5, 'pi-ish', true), PHP_EOL; // pi-ish: 2.5 (verbose)
```

Scalars are `int`, `float`, `string`, `bool`. Compound types are `array`, `object`, `callable`, `iterable`, and any class or interface name. On top of those, PHP has a handful of types that only make sense in one position: `void` and `never` as return types (`never` means the function throws or exits), `static` as the return type of a fluent method, `self` for the current class, `mixed` when you really accept anything, and `null`, `true`, `false` as standalone types since PHP 8.2.

They combine. `?string` is `string|null`. `int|string` is a union (PHP 8.0). `Countable&Traversable` is an intersection (PHP 8.1): the object must implement both. `(Countable&Traversable)|null` mixes the two (PHP 8.2), and there are no generics, tuples or structural types.

Types go on parameters, return values, properties, and since PHP 8.3 on class constants:

```php
<?php
declare(strict_types=1);

final class Temperature
{
    public const string UNIT = 'C';

    public function __construct(
        public readonly float $degrees,
    ) {
    }
}

$t = new Temperature(21.5);
var_dump($t->degrees); // float(21.5)
```

Untyped parameters and properties still exist and mean `mixed`. Declare them in new code.

## What `int` really accepts

**Without `strict_types`, PHP coerces scalar arguments to the declared type when it can.** Pass the string `"12"` to an `int` parameter and the function receives the integer `12`. Pass `"12abc"` and you get a `TypeError`. Pass `1.5` and you get `1` with a deprecation notice.

| You pass | `int` parameter, coercive mode | `int` parameter, strict mode |
|---|---|---|
| `12` | `12` | `12` |
| `"12"` | `12` | `TypeError` |
| `"12abc"` | `TypeError` | `TypeError` |
| `12.0` | `12` | `TypeError` |
| `1.5` | `1`, deprecated since 8.1 | `TypeError` |
| `true` | `1` | `TypeError` |
| `null` | `TypeError` (`?int` accepts it) | `TypeError` (`?int` accepts it) |

Coercion only concerns scalars. An array is never turned into a string, an object never into an int. And one conversion is always allowed, even in strict mode: an `int` where a `float` is expected, because that never loses information.

<img src="images/ch03-strict-gate.png" alt="A gate with two lanes into a function. The relaxed lane has a small elephant reshaping a string 12 into a number 12 before letting it through. The strict lane has a stern elephant holding a stop sign in front of the same string" width="560">

## The switch is per file, and per caller

```php
<?php
declare(strict_types=1);

function double(int $n): int
{
    return $n * 2;
}

echo double(21), PHP_EOL;    // 42
echo double('21'), PHP_EOL;  // TypeError: must be of type int, string given
```

Delete the `declare` line and the second call prints 42. Three rules decide where the switch applies:

**It is per file.** There is no global setting, no `php.ini` flag, no project-wide option. Each file states its own mode, and a file without the line is in coercive mode.

**It applies to calls made from the file, not to functions defined in it.** If `double()` lives in a strict file and is called from a coercive file, `double('21')` coerces. This is deliberate: a library author cannot force strictness on code that calls it, and legacy code keeps working when it calls a modern library.

**It covers return values too.** A strict-mode function that declares `: int` and returns `"42"` throws.

In practice, put `declare(strict_types=1);` at the top of every file you write and let your code-style tool enforce it.

> PHP checks types with or without `strict_types`. The switch decides whether a string that looks like a number is accepted as a number.

## Converting on purpose

When you want a conversion, write a cast:

```php
<?php
declare(strict_types=1);

var_dump((int) '42');        // int(42)
var_dump((int) '42 apples'); // int(42): a cast takes the leading digits
var_dump((int) 'apples');    // int(0)
var_dump((string) 3.0);      // string(1) "3"
var_dump((bool) '0');        // bool(false): "0" is falsy, "0.0" is not
var_dump(intval('0x1A', 16)); // int(26)
```

These casts never throw and never warn, so only use them on input you have already validated. To check before converting, `is_int()`, `is_string()`, `is_numeric()` and their siblings return booleans, and `filter_var($x, FILTER_VALIDATE_INT)` returns the integer or `false`.

To see what you are holding, `var_dump()` prints the type and value. `get_debug_type()` (PHP 8.0) returns the name you would write in a declaration (`int`, `string`, `App\User`), where the older `gettype()` returns `integer` and `object`.

## Null and the standard library

Your own functions reject `null` for a non-nullable parameter in both modes. **Built-in functions still accept `null` there, and that is deprecated.** `strlen(null)` returns `0` today with a deprecation notice (since PHP 8.1), and the next major version is expected to throw. Code that calls `strlen($_GET['q'])` on a missing parameter will then break, so write `strlen($_GET['q'] ?? '')`.

Return values changed too. Where functions used to return `false` on failure, many throw a `ValueError` (PHP 8.0), and the ones that still return `false` are documented that way. When the documentation says `string|false`, check for `false` with `===`, never with `if (!$result)`, because `"0"` and `""` are falsy too.

## Numbers, briefly

An `int` is 64 bits on every platform you will meet. Overflow does not wrap; **an integer that overflows becomes a float**, silently:

```php
<?php
declare(strict_types=1);

var_dump(PHP_INT_MAX + 1); // float(9.223372036854776E+18)
var_dump(0.1 + 0.2 === 0.3); // bool(false), as in every IEEE 754 language
var_dump(intdiv(7, 2), 7 / 2); // int(3), float(3.5)
```

Division always produces a float unless both operands are integers and the result is exact. `intdiv()` gives integer division; `%` is the integer modulo; `fmod()` the float one. For money or anything decimal, the `bcmath` extension and its `BcMath\Number` class (PHP 8.4) do arbitrary-precision arithmetic.

## Generics

PHP has no generics. `array` is the type of every array, whatever it contains, and a `Collection` class cannot say what it collects. **Developers write these types in docblocks, and static analysers read them**, usually as a required step of the build on a maintained project:

```php
<?php
declare(strict_types=1);

/**
 * @template T
 * @param list<T> $items
 * @param callable(T): bool $keep
 * @return list<T>
 */
function keep(array $items, callable $keep): array
{
    return array_values(array_filter($items, $keep));
}

/** @var list<int> $evens */
$evens = keep([1, 2, 3, 4], fn (int $n) => $n % 2 === 0);
```

PHP reads `array` and `callable`. PHPStan and Psalm read `list<T>` and `callable(T): bool`, infer that `$evens` holds integers, and fail the build if you pass strings. `list<int>`, `array<string, User>`, `non-empty-string`, `int<1, max>`: you can express more in a docblock than in the language, and the two tools agree on most of it. [Tests, Static Analysis, and Tooling](ch12-tooling.md) shows how to set one up.

<img src="images/ch03-two-readers.png" alt="One line of code with a docblock above it. The PHP engine, drawn as an elephant, reads only the code line. A second character with a magnifying glass reads the docblock and nods" width="560">

## The trap

The first mistake is to write `function f(int $n)` in a file without `strict_types`, pass `"12"` in a test, watch it work, and conclude that PHP checks nothing, when it converted the string before calling the function. The second is the reverse: adding `declare(strict_types=1)` to one file and expecting the whole application to become strict. Only the calls in that file changed.

To avoid both, put the line in every file, enforce it with a code-style rule, and run a static analyser so you find type errors at build time instead of in production.

I mentioned arrays several times without explaining them, and they probably differ from what your language calls an array. See [Arrays](ch04-arrays.md).
