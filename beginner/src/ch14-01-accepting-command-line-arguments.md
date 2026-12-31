# Accepting Command Line Arguments

Create a directory for the project and, inside it, a file called `phpgrep.php`. **Everything typed after `php` on the command line lands in an array called `$argv`**, available to every script run from a terminal:

```php
<?php
declare(strict_types=1);

var_dump($argv);
```

```console
$ php phpgrep.php apple fruits.txt
array(3) {
  [0]=>
  string(11) "phpgrep.php"
  [1]=>
  string(5) "apple"
  [2]=>
  string(9) "fruits.txt"
}
```

<img src="images/ch14-argv-slots.png" alt="The command line php phpgrep.php apple fruits.txt with each word after php landing in a numbered slot of the $argv array: the script name in slot 0, apple in slot 1, fruits.txt in slot 2" width="560">

`$argv[0]` is the name of the script. Your arguments start at index `1`: here `$argv[1]` is the word to search for and `$argv[2]` the file to search in.

## Reading two arguments

Here is the simplest way to read them:

```php,norun
<?php
declare(strict_types=1);

$query = $argv[1];
$filename = $argv[2];

echo "Searching for \"{$query}\" in \"{$filename}\"\n";
```

It works with two arguments. Now run it with only one:

```console
$ php phpgrep.php apple
```

PHP prints a warning about the missing `$argv[2]`, treats it as `null`, and continues. The user of your tool needs a clearer message, so check the number of arguments first:

```php
<?php
declare(strict_types=1);

if (count($argv) < 3) {
    echo "Usage: php phpgrep.php <query> <filename>\n";
    exit(1);
}

$query = $argv[1];
$filename = $argv[2];

echo "Searching for \"{$query}\" in \"{$filename}\"\n";
```

**`exit(1)` stops the script and gives the number `1` to the shell as the exit code.** By Unix convention, `0` means "it worked" and anything else means "something went wrong". The shell uses it when you chain commands with `&&`, for example.

## Grouping the arguments: `GrepOptions`

You will soon pass these two values to several functions, and add a third one. Put them in a small class that holds the options of the program:

```php
<?php
declare(strict_types=1);

final class GrepOptions
{
    public function __construct(
        public readonly string $query,
        public readonly string $filename,
    ) {
    }

    public static function fromArgv(array $argv): self
    {
        return new self(
            query: $argv[1],
            filename: $argv[2],
        );
    }
}

if (count($argv) < 3) {
    echo "Usage: php phpgrep.php <query> <filename>\n";
    exit(1);
}

$options = GrepOptions::fromArgv($argv);

echo "Searching for \"{$options->query}\" in \"{$options->filename}\"\n";
```

Two readonly properties, set once through constructor promotion, as in [Chapter 5](ch05-00-classes.md). **A `GrepOptions` cannot change after you create it.** `fromArgv()` is a static method that takes the `$argv` array and returns a `GrepOptions`, so the code that reads the arguments is in one place.

Run it again to check that nothing changed from the outside:

```console
$ php phpgrep.php apple fruits.txt
Searching for "apple" in "fruits.txt"
```
