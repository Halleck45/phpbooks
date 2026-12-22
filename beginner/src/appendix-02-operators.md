# B - Operators and Symbols

Here are PHP's operators, grouped by what they do.

## Arithmetic

| Operator | Meaning |
|---|---|
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `%` | Modulo (remainder) |
| `**` | Exponentiation |

## Assignment

| Operator | Meaning |
|---|---|
| `=` | Assign |
| `+=` `-=` `*=` `/=` | Arithmetic, then assign |
| `.=` | Concatenate, then assign |
| `%=` `**=` | Modulo / exponentiate, then assign |

Each compound assignment operator is shorthand: `$x += 1` is exactly `$x = $x + 1`.

## Comparison

| Operator | Meaning |
|---|---|
| `==` | Equal, after type juggling |
| `===` | Identical: same type and value, no juggling |
| `!=` `<>` | Not equal |
| `!==` | Not identical |
| `<` `>` `<=` `>=` | Less than, greater than, and their "or equal" variants |
| `<=>` | Spaceship |

The spaceship operator (`<=>`) compares two values and returns `-1`, `0`, or `1`, meaning less than, equal, or greater than. Use it in the function you pass to `usort()`:

```php
<?php

$numbers = [5, 3, 8, 1];
usort($numbers, fn($a, $b) => $a <=> $b);
```

Prefer `===` over `==` by default, for the reasons covered in [Chapter 3](ch03-02-data-types.md).

## Logical

| Operator | Meaning |
|---|---|
| `&&` | And |
| `\|\|` | Or |
| `!` | Not |
| `and` `or` `xor` | Word forms of and/or/exclusive-or |

`and`/`or` do the same job as `&&`/`||`, but at much lower precedence, low enough to lose to `=`. The result can surprise you:

```php
<?php

$result = false or true;
var_dump($result); // bool(false)
```

PHP reads this line as `($result = false) or true`, so `$result` is `false`. With `||`, it is `true`. Always use `&&` and `||`.

## String

| Operator | Meaning |
|---|---|
| `.` | Concatenation |
| `.=` | Concatenate and assign |

## Array

| Operator | Meaning |
|---|---|
| `+` | Union: keys from the left array win on conflict |
| `...` | Spread: unpacks one array's elements into another, or into a function call |

Array `+` is different from `array_merge()`: when both arrays have the same string key, `+` keeps the value from the left array, and `array_merge()` keeps the value from the right one.

## Null-related

| Operator | Meaning |
|---|---|
| `??` | Null coalescing: right side, only if left side is `null` or unset |
| `??=` | Null coalescing assignment |
| `?->` | Nullsafe method/property access |

```php,norun
<?php

$name = $user->name ?? 'Anonymous';   // fall back if null
$config['retries'] ??= 3;             // set only if not already set

$city = $user?->address?->city;       // null, not a fatal error, if either is null
```

The nullsafe operator is covered in [Chapter 6](ch06-03-match-and-nullsafe.md).

## Other symbols

| Symbol | Meaning |
|---|---|
| `$` | Marks a variable name |
| `->` | Access a property or method on an object instance |
| `::` | Access a static property, static method, class constant, or parent from within a class |
| `#[...]` | Attribute: structured metadata attached to a class, method, or property |

Attributes are covered in [Chapter 20](ch20-04-attributes.md).
