# Working with Environment Variables

`search()` can ignore case, but `fromArgv()` always sets `ignoreCase` to `false`, so you cannot turn it on from the terminal. In this section, you read it from an environment variable.

You could use a third argument, but you may want to ignore case for every search without typing an option each time. **You set an environment variable once, and every command you run afterward can read it**, until you close the terminal or unset it.

<img src="images/ch14-env-sticky-note.png" alt="A terminal window with a sticky note reading PHPGREP_IGNORE_CASE=1 stuck to its frame, and a row of small commands inside the window each glancing up at the note" width="520">

## Reading it with `getenv()`

```php
<?php
// src/GrepOptions.php
declare(strict_types=1);

final class GrepOptions
{
    public function __construct(
        public readonly string $query,
        public readonly string $filename,
        public readonly bool $ignoreCase,
    ) {
    }

    public static function fromArgv(array $argv): self
    {
        return new self(
            query: $argv[1],
            filename: $argv[2],
            ignoreCase: getenv('PHPGREP_IGNORE_CASE') !== false,
        );
    }
}
```

**`getenv('PHPGREP_IGNORE_CASE')` returns the variable's value as a string if it is set, and the boolean `false` if it is not set at all.** With `!== false`, any value turns the option on: `PHPGREP_IGNORE_CASE=1`, but also `PHPGREP_IGNORE_CASE=0`, or an empty value. As an exercise, change the code so that only `"1"` turns it on.

## Trying it

```console
$ php phpgrep.php APPLE fruits.txt
```

There is no output, because no line contains `APPLE` in capital letters. Now turn the option on:

```console
$ PHPGREP_IGNORE_CASE=1 php phpgrep.php APPLE fruits.txt
Apple pie recipe
apple sauce for the win
```

Writing `PHPGREP_IGNORE_CASE=1` just before the command, on the same line, sets it for that command only. To keep it for the rest of the session, use `export`:

```console
$ export PHPGREP_IGNORE_CASE=1
$ php phpgrep.php APPLE fruits.txt
Apple pie recipe
apple sauce for the win
```

## `getenv()` versus `$_ENV`

You can also read environment variables from the `$_ENV` superglobal, but PHP only fills it if the `variables_order` setting in `php.ini` contains the letter `E`. On many installations it does not, and `$_ENV` is empty. `getenv()` does not depend on this setting, so your tool works on every machine.
