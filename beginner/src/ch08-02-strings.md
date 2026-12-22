# Storing UTF-8 Encoded Text with Strings

If you ask PHP for the length of the word `café` with `strlen()`, it answers five.

You met strings in [Hello, World!](ch01-02-hello-world.md) and used interpolation in the [guessing game](ch02-00-guessing-game-tutorial.md). This section explains one more thing about them: **a PHP string is a sequence of bytes, and one character can take several bytes.** You do not see the difference with plain English text, but you do with accented letters.

## Single and double quotes

In single quotes, PHP keeps the text as it is, except for `\'` and `\\`. In double quotes, it replaces variables with their values and translates sequences like `\n` and `\t`:

```php
<?php

declare(strict_types=1);

$name = 'Damien';

echo 'Hello, $name\n';   // Hello, $name\n  (literal, no processing)
echo "Hello, $name\n";   // Hello, Damien  (interpolated, newline applied)
```

**Use single quotes when there is nothing to replace.** The next person who reads your code then knows that the text does not contain any variable.

## Bytes versus characters

**PHP's classic string functions (`strlen()`, `strtoupper()`, `substr()` and their relatives) work on bytes.** In plain English text, one byte is one character. In UTF-8, the encoding you will normally use, other characters take two to four bytes:

```php
<?php

declare(strict_types=1);

$name = 'café';

echo strlen($name) . "\n";     // 5, not 4!
echo mb_strlen($name) . "\n";  // 4, correct
```

<img src="images/ch08-bytes-vs-chars.png" alt="The word café as four letter tiles above a ruler of five byte cells, the é spanning two of them: strlen counts the cells, mb_strlen counts the tiles" width="560">

`café` has four characters, but UTF-8 stores the é in two bytes, so `strlen()`, which counts bytes, says five. `mb_strlen()` (`mb` stands for multibyte) counts characters.

Try it: replace `café` with a single emoji. `strlen()` says four, `mb_strlen()` says one.

**If a string could contain something a user typed (a name, a comment, a search term), use the `mb_` variant.** Otherwise, you may have bugs that only appear for users with accented names. Use `strlen()` when you want a number of bytes, such as the size of a file's contents.

> [!WARNING]
> `strlen()` counts bytes, and `mb_strlen()` counts characters.

## Everyday string functions

Here are the functions you will use most often with strings:

```php
<?php

declare(strict_types=1);

$message = 'PHP is not dead, it just smells funny.';

if (str_contains($message, 'not dead')) {
    echo "Reassuring.\n";
}

$corrected = str_replace('not dead', 'thriving', $message);
echo $corrected . "\n";

$excerpt = substr($message, 0, 12);
echo $excerpt . "...\n"; // PHP is not d...

$formatted = sprintf('%s scored %d%% on the test.', 'Alice', 92);
echo $formatted . "\n"; // Alice scored 92% on the test.
```

`str_contains()` (PHP 8.0 and later) asks whether one string appears inside another and returns a boolean. In older code, you will see `strpos($haystack, $needle) !== false` instead. `str_replace()` swaps every occurrence of a substring. `substr()` cuts out a portion by start position and length, and like `strlen()` it has an `mb_substr()` twin that counts characters, under the same rule as above.

**`sprintf()` builds a string from a template and a list of values.** With more than one or two values, it is easier to read than a chain of concatenations. You can also control the format: in `%d%%` above, `%d` formats `92` as an integer, and `%%` prints a literal `%`. `printf()` works the same way, but prints the string instead of returning it.

<img src="images/ch08-sprintf-template.png" alt="A sprintf template drawn as a fill-in-the-blank form, with the values Alice and 92 dropping into the two blanks to produce the finished sentence" width="520">

## More on interpolation

You used interpolation in [Chapter 2](ch02-00-guessing-game-tutorial.md). **You can put more than a variable inside `{$...}`**: array access, property access, and method calls also work:

```php
<?php

declare(strict_types=1);

$user = ['name' => 'Alice', 'age' => 30];

echo "{$user['name']} is {$user['age']} years old.\n";
```

Without the braces, `"$user['name']"` is a syntax error. Use the braces for anything more than a single `$variable`.
