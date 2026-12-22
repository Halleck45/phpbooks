# Reading a File

phpgrep reads its arguments but does not search anything yet. Create a file to search, next to `phpgrep.php`:

```console
$ cat fruits.txt
Apple pie recipe
apple sauce for the win
Banana bread is better
cherry clafoutis
```

Two of the four lines are about apples, one with a capital letter and one without. You will need this difference later.

## Reading the whole file into lines

**PHP's `file()` function reads a file straight into an array, one element per line**:

```php,norun
<?php

$lines = file($options->filename, FILE_IGNORE_NEW_LINES);
```

<img src="images/ch14-file-to-lines.png" alt="A sheet of paper going through file(), coming out as a stack of separate strips, one per line, then through a sieve labeled str_contains that keeps only the strip containing the word" width="600">

The `FILE_IGNORE_NEW_LINES` flag strips the trailing `\n` from each line as it reads. You will also see `file_get_contents()` followed by `explode("\n", ...)`, which gives a similar result.

## Searching each line

To find the lines that match, use `str_contains()`, available since PHP 8:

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

$lines = file($options->filename, FILE_IGNORE_NEW_LINES);

foreach ($lines as $line) {
    if (str_contains($line, $options->query)) {
        echo $line . "\n";
    }
}
```

```console
$ php phpgrep.php apple fruits.txt
apple sauce for the win
```

Only the lowercase `apple` line matched. **`str_contains()` is case-sensitive**: `"Apple pie recipe"` does not contain the substring `"apple"`. Two sections from now, you will add an option to ignore case.

## When the file does not exist

Point phpgrep at a file that does not exist:

```console
$ php phpgrep.php apple missing.txt

Warning: file(missing.txt): Failed to open stream: No such file or directory in phpgrep.php on line 20
```

`file()` returns `false` when it cannot open the file, so the `foreach` has nothing to loop over, and the program ends normally. **On a server where warnings are not displayed, the user would think that phpgrep found nothing, when it did not read the file.**

You can add a check before reading:

```php
<?php

if (!file_exists($options->filename)) {
    echo "Error: file \"{$options->filename}\" not found.\n";
    exit(1);
}

$lines = file($options->filename, FILE_IGNORE_NEW_LINES);
```

```console
$ php phpgrep.php apple missing.txt
Error: file "missing.txt" not found.
```

The message is now clear, but this check has two problems. `file_exists()` does not tell you whether you have permission to read the file: if you do not, `file()` still fails as before. You would also have to copy the check everywhere you open a file.

<img src="images/ch14-locked-door.png" alt="Two doors side by side: the first is missing, only an empty frame; the second exists but carries a padlock. file_exists() only notices the first problem, is_readable() notices both" width="520">

The next section solves both.
