# Step Debugging with Xdebug

With Xdebug, you can pause your program at a line you choose, and read the value of every variable at that point.

**Xdebug is a PHP extension, which you install and then enable in PHP's configuration.** This takes more setup than `var_dump()`, but you do not have to guess in advance what to print.

## Installing it

Xdebug is not bundled with PHP, so it needs installing separately. The generic way is through PECL:

```console
$ pecl install xdebug
```

Most package managers offer it too (`apt install php-xdebug` on Debian and Ubuntu, `brew install php` followed by `pecl install xdebug` on macOS with Homebrew's PHP). Whichever route you take, it then needs to be switched on in `php.ini` with a line resembling:

```ini
zend_extension=xdebug
```

Confirm it loaded:

```console
$ php -v
PHP 8.3.0 (cli) (built: ...)
    with Xdebug v3.3.0, Copyright (c) 2002-2024, by Derick Rethans
```

If Xdebug's name shows up there, it is active.

## `xdebug.mode`: turning on what you need

Xdebug has several features, and you choose which ones to enable with the `xdebug.mode` setting. It takes a comma-separated list in `php.ini`:

```ini
xdebug.mode=develop,debug
```

You can leave `develop` on all the time on your own computer. It improves the output of PHP: `var_dump()` prints with color and tells you the file and line it was called from, and an uncaught exception comes with a more detailed stack trace. **You need `debug` for step debugging.**

## Connecting an editor

PHP runs your script, and your editor shows you where it paused. PhpStorm and VS Code (with the "PHP Debug" extension) can both do this. Xdebug connects to the editor on port 9003 by default.

The steps are the same in both editors. You tell the editor to start listening for Xdebug connections. You click in the margin next to a line of code, and a red dot appears: a **breakpoint**, which means "pause here." Then you run the script, from the terminal with `php your_script.php` or by reloading a page served by `php -S`, with `xdebug.mode` including `debug`. **PHP stops just before it runs that line, and the editor shows the value of every variable at that point.**

<img src="images/ch13-breakpoint.png" alt="A script frozen at a breakpoint: the lines above have run, the marked line has not, and a panel next to it shows the current value of every variable" width="560">

From there you have three ways to move. Step **over** a line runs it and stops at the next one. Step **into** a function call follows execution inside the function instead of running it as a block. Step **out** finishes the current function and stops back in its caller. Variables update in the panel as you go.

<img src="images/ch13-step-over-into-out.png" alt="The three moves of a step debugger: step over jumps to the next line, step into descends inside a function call, step out climbs back to the caller" width="560">

## Trying it on the guestbook

The validation code from [Chapter 10](ch10-02-validation-and-xss.md) is a good place to practice:

```php,norun
if ($name === '') {
    $errors[] = 'Name cannot be empty.';
} elseif (mb_strlen($name) > 60) {
    $errors[] = 'Name is too long.';
}
```

Set a breakpoint on the `if ($name === '')` line. Start the built-in server with `xdebug.mode=debug` set, start listening in your editor, and submit the guestbook form with the name field left blank. Execution pauses right there. The variables pane shows `$name` as an empty string and `$errors` as an empty array. Step over the next lines, and you see the first entry appear in `$errors`. You did not have to add or remove any `var_dump()`.

## Profiling

With `xdebug.mode=profile`, Xdebug records how long each function call took and writes the result to a "cachegrind" file (`xdebug.output_dir` says where). Tools like QCachegrind, or the profiler built into PhpStorm, read that file and show you where a slow request spent its time: which functions, how many calls, and what share of the total. [Chapter 15](ch15-04-performance.md) says more about performance.

## Which one to use

Start with `var_dump()` and `print_r()`, because they need no setup and you will find many bugs with them.

**Use Xdebug when a bug depends on a sequence of calls, or when you have already added and removed `var_dump()` three times for the same problem.**
