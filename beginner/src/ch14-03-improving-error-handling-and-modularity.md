# Refactoring to Improve Modularity and Error Handling

So far, all the code of phpgrep is in one script, so you cannot test one part without running the whole program. **In this section, you split phpgrep into parts that you can call separately**, and you replace the `file_exists()` check with an exception.

<img src="images/ch14-split.png" alt="Before and after: one long script doing everything on the left; on the right, the same program as three small files in a src folder plus a thin entry script that only wires them together" width="600">

## A specific exception

As in [Chapter 9](ch09-00-error-handling.md), write an exception class for this problem. Extend `RuntimeException`, PHP's class for errors that happen while the program runs:

```php
<?php
// src/FileNotFoundException.php
declare(strict_types=1);

final class FileNotFoundException extends RuntimeException
{
}
```

The class is empty, because **you only need its name**: with `catch (FileNotFoundException $e)`, you handle this problem and no other.

## Extracting `search()`

Now move the reading and matching into a function. It takes a `GrepOptions`, returns the matching lines, and throws if the file cannot be read:

```php,norun
<?php
// src/search.php
declare(strict_types=1);

require_once __DIR__ . '/FileNotFoundException.php';

function search(GrepOptions $options): array
{
    if (!is_readable($options->filename)) {
        throw new FileNotFoundException("Cannot read file: {$options->filename}");
    }

    $lines = file($options->filename, FILE_IGNORE_NEW_LINES);

    $matches = [];
    foreach ($lines as $line) {
        if (str_contains($line, $options->query)) {
            $matches[] = $line;
        }
    }

    return $matches;
}
```

`is_readable()` checks that the file exists *and* that you have permission to read it. If not, `search()` throws an exception with the name of the file, and the caller can catch it.

`GrepOptions` moves into its own file too, unchanged:

```php
<?php
// src/GrepOptions.php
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
```

## The main script

With `GrepOptions` and `search()` in `src/`, `phpgrep.php` only reads the arguments and prints the results:

```php,norun
<?php
// phpgrep.php
declare(strict_types=1);

require __DIR__ . '/src/GrepOptions.php';
require __DIR__ . '/src/FileNotFoundException.php';
require __DIR__ . '/src/search.php';

function main(array $argv): int
{
    if (count($argv) < 3) {
        echo "Usage: php phpgrep.php <query> <filename>\n";
        return 1;
    }

    $options = GrepOptions::fromArgv($argv);

    try {
        $matches = search($options);
    } catch (FileNotFoundException $e) {
        echo "Error: {$e->getMessage()}\n";
        return 1;
    }

    foreach ($matches as $line) {
        echo $line . "\n";
    }

    return 0;
}

exit(main($argv));
```

**`main()` returns an exit code, and only the last line of the file calls `exit()`.** You can therefore call `main()` from a test: if it called `exit()` itself, it would stop the test run too.

```console
$ php phpgrep.php apple fruits.txt
apple sauce for the win

$ php phpgrep.php apple missing.txt
Error: Cannot read file: missing.txt
```

phpgrep still does the same thing. When you reorganize code without changing what it does, you are *refactoring*.

`search()` does not call `exit` or `echo`, so in the next section you can call it from a test.
