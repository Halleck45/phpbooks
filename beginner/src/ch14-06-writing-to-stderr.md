# Writing to Standard Error

So far, phpgrep prints everything with `echo`: matches, usage message, and errors. This section explains why errors should go somewhere else.

**A program has two output streams.** Standard output (`STDOUT`) is for the program's results. Standard error (`STDERR`) is for diagnostics, warnings and error messages. `echo` writes to the first. In a terminal, you see both in the same place, but you need to separate them when you send the results to a file.

## The problem

```console
$ php phpgrep.php apple missing.txt > results.txt
$ cat results.txt
Error: Cannot read file: missing.txt
```

The error message is now *inside* `results.txt`. If another script reads that file, it will treat the error as a matching line.

<img src="images/ch14-two-streams.png" alt="A program with two pipes coming out of it: STDOUT flows into a file named results.txt, STDERR flows to the screen. The two never meet" width="600">

## The solution: `fwrite(STDERR, ...)`

In PHP, the constant `STDERR` is standard error, and you write to it with `fwrite()`:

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
        fwrite(STDERR, "Usage: php phpgrep.php <query> <filename>\n");
        return 1;
    }

    $options = GrepOptions::fromArgv($argv);

    try {
        $matches = search($options);
    } catch (FileNotFoundException $e) {
        fwrite(STDERR, "Error: {$e->getMessage()}\n");
        return 1;
    }

    foreach ($matches as $line) {
        echo $line . "\n";
    }

    return 0;
}

exit(main($argv));
```

You only changed the two lines that print an error. Run the same command again:

```console
$ php phpgrep.php apple missing.txt > results.txt
Error: Cannot read file: missing.txt
$ cat results.txt
$
```

You still see the error in your terminal, because **`>` only redirects `STDOUT`**, and `results.txt` is empty. Try it with a file that has matches: they go to `results.txt`.

## Exit codes

The value returned by `main()` is the exit code of the program: `1` after an error, `0` otherwise, even when no line matches. A shell script can therefore check whether phpgrep worked without reading its output.

phpgrep now reads its arguments, searches a file, reports errors on a separate stream, can ignore case, and has tests.

In [Chapter 15](ch15-00-functional-features.md), you will improve it once more, with generators.
