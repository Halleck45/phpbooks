# Control Flow

In the guessing game, you used `if` to decide and `while` to repeat. **With decisions and loops, you control which lines PHP runs, and how many times.** PHP has a few variations on each.

## `if` / `elseif` / `else`

```php
<?php

$temperature = 18;

if ($temperature > 30) {
    echo "Hot.\n";
} elseif ($temperature > 15) {
    echo "Pleasant.\n";
} else {
    echo "Bring a jacket.\n";
}
```

Same shape as the comparison in the game: PHP runs the first block whose condition is true and skips the rest, or falls back to `else`. It is `elseif`, one word. `else if`, two words, works too, but `elseif` is the usual convention.

**The condition does not have to be a boolean, but write it as if it did.** PHP converts whatever you hand it: `0`, `""`, `null` and `[]` all count as false, everything else as true. This is the type juggling from [Data Types](ch03-02-data-types.md), so write an explicit comparison whenever the value is not a boolean.

When several branches all compare the same value against a list of possibilities, use `match` instead.

## `match`

PHP 8 added `match`, which you can use in most places where older code uses `switch`:

```php
<?php

$httpStatus = 404;

$message = match (true) {
    $httpStatus >= 200 && $httpStatus < 300 => "Success",
    $httpStatus >= 400 && $httpStatus < 500 => "Client error",
    $httpStatus >= 500 => "Server error",
    default => "Unknown",
};

echo $message; // Client error
```

<img src="images/ch03-match-arms.png" alt="A value entering a match block drawn as a railway switch: several arms with a condition each, and only one arm lit up, leading to the single result that comes out" width="520">

**`match` is an expression: it produces a value**, which you can assign, as above. It has two other advantages over `switch`: it compares with `===`, so PHP does not convert the values, and it only runs one arm, so you do not need `break`. In [Chapter 6](ch06-00-enums.md), you use `match` with enums.

## Loops

**`while` runs as long as its condition holds, and checks it before each pass:**

```php
<?php

$count = 3;
while ($count > 0) {
    echo "{$count}...\n";
    $count--;
}
echo "Go!\n";
```

The game's `while (true)` was the extreme case: a condition that never turns false, and `break` as the only way out.

**`do...while` checks the condition after each pass instead**, so the body runs at least once:

```php
<?php

do {
    echo "This runs once even if the condition is already false.\n";
} while (false);
```

<img src="images/ch03-while-vs-dowhile.png" alt="Two doors: with while, the ticket is checked before entering, so you may never get in; with do while, you enter first and the ticket is checked on the way back, so you always get in once" width="560">

**`for` is the classic three-part loop**, at home whenever you need a counter:

```php
<?php

for ($i = 0; $i < 5; $i++) {
    echo "{$i}\n";
}
```

Start value, condition, step, all on one line: `$i` starts at 0, the body runs while `$i < 5`, and `$i++` adds one after every pass.

**`foreach` walks a collection directly, no counter to maintain**. You will use it constantly with the arrays of [Chapter 8](ch08-00-common-collections.md):

```php
<?php

$fruits = ["apple", "banana", "cherry"];

foreach ($fruits as $fruit) {
    echo "{$fruit}\n";
}

$prices = ["apple" => 0.5, "banana" => 0.3];

foreach ($prices as $name => $price) {
    echo "{$name}: \${$price}\n";
}
```

The second form, `as $name => $price`, gives you both the key and the value.

## `break` and `continue`

You met both in the game: **`break` leaves the loop at once, `continue` skips to the next round.**

<img src="images/ch02-loop-track.png" alt="A running track drawn as a loop, with a door marked break leading out and a shortcut marked continue leading back to the start line" width="520">

```php
<?php

foreach ([1, 2, 3, 4, 5] as $n) {
    if ($n === 3) {
        continue; // skip 3, keep going
    }
    if ($n === 5) {
        break; // stop entirely once we hit 5
    }
    echo "{$n}\n";
}
// prints 1, 2, 4
```

Both accept an optional number: `break 2` leaves two nested loops at once. Use it rarely, because it is hard to follow when you read the code again a month later.

Try it: rewrite the game's three-way comparison as a `match (true)` that produces the message, then print it. The `break` has to stay outside the `match`, since each arm of a `match` must be an expression, and `break` is a statement.
