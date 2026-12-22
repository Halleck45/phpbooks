# Improving Our CLI Project

If you run `phpgrep` on a two-gigabyte log file, nothing happens for a long time, then all the matching lines appear at once. To see why, look at this version of `search()`, similar to the one from [Chapter 14](ch14-00-a-cli-project.md):

```php
<?php
declare(strict_types=1);

function search(GrepOptions $options): array
{
    $contents = file_get_contents($options->filename);

    if ($contents === false) {
        throw new RuntimeException("Could not read file: {$options->filename}");
    }

    $matches = [];

    foreach (explode("\n", $contents) as $line) {
        $haystack = $options->ignoreCase ? strtolower($line) : $line;
        $needle = $options->ignoreCase ? strtolower($options->query) : $options->query;

        if (str_contains($haystack, $needle)) {
            $matches[] = $line;
        }
    }

    return $matches;
}
```

`file_get_contents()` reads the *entire* file into one string, and `$matches` grows with each matching line. **You keep the whole file and every match in memory**, and the user sees nothing until `search()` has checked the last line.

## Rewriting `search()` as a generator

You need two changes. First, `yield` each match as soon as you find it, without collecting them in `$matches`. Second, replace `file_get_contents()`, which loads the whole file, with `fopen()` and `fgets()`, which read one line at a time:

```php
<?php
declare(strict_types=1);

function searchLines(GrepOptions $options): Generator
{
    $handle = fopen($options->filename, 'r');

    if ($handle === false) {
        throw new RuntimeException("Could not read file: {$options->filename}");
    }

    $needle = $options->ignoreCase ? strtolower($options->query) : $options->query;

    while (($line = fgets($handle)) !== false) {
        $haystack = $options->ignoreCase ? strtolower($line) : $line;

        if (str_contains($haystack, $needle)) {
            yield $line;
        }
    }

    fclose($handle);
}
```

<img src="images/ch15-grep-stream.png" alt="Before: the whole file is lifted into memory and matches pile up while the screen stays blank. After: lines flow one at a time through the function to the screen, and memory holds a single line" width="600">

**The function now only keeps one line in memory at a time.** The error check has moved to `fopen()`, and throws the same `RuntimeException`, from [Chapter 9](ch09-02-exceptions.md).

Be careful with this exception. Because `searchLines()` contains `yield`, PHP runs none of its code when you call it, `fopen()` included. **PHP throws the exception when the `foreach` starts**, so you have to catch it there.

## Updating `phpgrep.php`

In the main script, put the whole loop inside the `try`:

```php,norun
<?php
declare(strict_types=1);

require __DIR__ . '/vendor/autoload.php';

$options = GrepOptions::fromArgv($argv);

try {
    foreach (searchLines($options) as $line) {
        echo $line;
    }
} catch (RuntimeException $e) {
    fwrite(STDERR, "Error: {$e->getMessage()}\n");
    exit(1);
}
```

To see the difference, keep only the call inside the `try`, put the `foreach` after the `catch`, and run `phpgrep` on a file that does not exist. PHP throws the exception in the `foreach`, outside the `try`, and you see a stack trace instead of your error message.

## The result

Run `phpgrep` on the two-gigabyte log again. **It prints each match as soon as it finds it**, without waiting for the end of the file. It also uses the same amount of memory for a small file and a large one.
