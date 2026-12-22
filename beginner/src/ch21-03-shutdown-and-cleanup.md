# Handling Shutdown and Cleanup

You may want to run some code at the end of every request, for example to log that it finished. You can often use `try`/`finally`, from [Chapter 9](ch09-00-error-handling.md), but PHP does not run the `finally` block after some fatal errors, such as running out of memory. **With `register_shutdown_function()`, you give PHP a function to run when the script ends, even after a fatal error.**

## `register_shutdown_function()`

```php
<?php

register_shutdown_function(function (): void {
    echo "Cleaning up before the script ends.\n";
});

echo "Doing regular work.\n";

// Simulate something going badly wrong.
strlen(); // fatal error: too few arguments
```

```console
$ php shutdown_demo.php
Doing regular work.
Fatal error: Uncaught ArgumentCountError: strlen() expects exactly 1 argument, 0 given...
Cleaning up before the script ends.
```

PHP prints the fatal error, then still runs the cleanup function. **The function runs after the last line of the script, after an uncaught exception, and after most fatal errors.** Register it once, near the top of your application.

Try it: replace the `strlen();` line with `exit;`, then with `throw new RuntimeException('boom');`. You see the cleanup line every time.

<img src="images/ch21-shutdown-hook.png" alt="Three ways a script can end, its last line, an uncaught exception, or a fatal error, all converge on the same door marked shutdown, where the cleanup runs before the request is gone" width="600">

## When it runs

As explained in [Chapter 18](ch18-01-request-model.md), PHP frees everything at the end of each request: variables, objects, and open files. **You therefore do not need a shutdown function to free memory or close files.**

The shutdown function is still part of the request, so the user may have to wait for it. Use it for something short, such as writing a line to a log, and use a queue, also from Chapter 18, for longer work.

## What you have built

You have written a router with an array and an `if`, controllers with ordinary classes, views with HTML and a little PHP, and a function that runs at the end of each request. **You will find a larger version of each in a framework.**

You started this book with `echo "Hello, world!\n";`, and you have now built a small website. To keep learning, choose a small program that you would use yourself, and write it.
