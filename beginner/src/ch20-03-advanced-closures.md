# First-Class Callable Syntax and Advanced Closures

To pass an existing function to `array_map()`, you can write its name as a string: `array_map('strlen', ...)`. **Since PHP 8.1, you can write `strlen(...)` instead.** This section explains the difference, and covers two other features of closures. Closures and arrow functions themselves are in [Chapter 15](ch15-01-closures.md).

## With a string or an array

Before PHP 8.1, passing an existing function or method to `array_map()` meant a string or an array:

```php
<?php

$lengths = array_map('strlen', ['a', 'bb', 'ccc']);

class Greeter
{
    public function greet(string $name): string
    {
        return "Hello, {$name}!";
    }
}

$greeter = new Greeter();
$greetCallable = [$greeter, 'greet'];

echo $greetCallable('Sam'), "\n"; // Hello, Sam!
```

You will see this in existing code. But `$greetCallable` is just an array holding an object and a string. Some editors cannot find the method from `'greet'`, and if you misspell the name, you only get an error on the line that calls it.

<img src="images/ch20-callable-handle.png" alt="On the left, a paper note with the word strlen written on it, floating with a question mark; on the right, strlen(...) drawn as a solid handle attached directly to the function itself" width="560">

## First-class callable syntax

**Write the function or method name followed by `(...)`, three literal dots, and PHP hands you a `Closure` pointing at it.**

```php
<?php

$lengths = array_map(strlen(...), ['a', 'bb', 'ccc']);

class Greeter
{
    public function greet(string $name): string
    {
        return "Hello, {$name}!";
    }
}

$greeter = new Greeter();
$greetCallable = $greeter->greet(...);

echo $greetCallable('Sam'), "\n"; // Hello, Sam!
```

The result is the same, but your editor and static analysis tools recognize `strlen(...)` and `$greeter->greet(...)` as a function and a method. You can jump to the definition, and if you rename `greet()`, the tools show you the places to update.

Try it: misspell `greet` in both versions. The old one fails at the call. The new one fails on the line that creates the closure.

## `Closure::fromCallable()`

Sometimes you receive the name of a function as a string, from a configuration file for example. **With `Closure::fromCallable()`, you convert any callable, such as a string or an array, into a `Closure`.**

```php
<?php

$callableFromConfig = 'strtoupper';

$closure = Closure::fromCallable($callableFromConfig);

echo $closure('hello'), "\n"; // HELLO
```

In your own code, you will usually write `strtoupper(...)` directly. You will see `Closure::fromCallable()` in libraries that accept a callable in any form.

## Static closures

In a closure created inside a method, you can use `$this`, so PHP keeps the object in memory as long as the closure exists. **If the closure does not need the object, declare it `static`, and it does not keep `$this`.**

```php
<?php

class Report
{
    private string $secret = 'internal data';

    public function makeFormatter(): Closure
    {
        return static function (string $line): string {
            return strtoupper($line);
        };
    }
}

$formatter = (new Report())->makeFormatter();

echo $formatter('quarterly summary'), "\n"; // QUARTERLY SUMMARY
```

<img src="images/ch20-static-closure.png" alt="Two closures leaving the same object: an ordinary one still tied to the object by a thread labeled $this, and a static one whose thread has been cut, drifting away on its own" width="560">

If you use `$this` inside a `static` closure, PHP throws an error when you call it. Here, PHP can free the `Report` object while you still use the formatter.
