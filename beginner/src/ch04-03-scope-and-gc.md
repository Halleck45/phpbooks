# Variable Scope and Garbage Collection

## Functions have their own scope

A variable created inside a function lives inside that function, and nowhere else:

```php
<?php
declare(strict_types=1);

function greet(): void
{
    $message = "Hello from inside greet()";
    echo $message . "\n";
}

greet();
echo $message ?? "no such variable out here\n";
```

Run it. The second line prints "no such variable out here": `$message` inside `greet()` and any `$message` floating around outside are unrelated, even though they share a name. **Every function gets its own private set of variables, invisible from outside.** This is called local scope. Because of it, you can call a function you did not write without worrying that it overwrites one of your variables.

Picture each function as a room with its own shelves. A box on a shelf in one room does not exist in the next.

<img src="images/ch04-scope-rooms.png" alt="The script is a large hall with its own boxes, and a function is a closed room with its own shelf: the box $message inside the room cannot be seen from the hall, and only a small hatch marked global lets the room reach a box outside" width="600">

## `global`, and why to avoid it

PHP does have a way to let a function read and write a variable from the top-level script: the `global` keyword.

```php
<?php
declare(strict_types=1);

$counter = 0;

function increment(): void
{
    global $counter;
    $counter++;
}

increment();
increment();
echo $counter; // 2
```

It works, but **avoid it in your own code.** You cannot tell from the function's signature that it changes `$counter`, and to know which functions do, you have to search the whole codebase for `global $counter`. In a large application, that takes a long time.

Prefer passing values in as parameters and getting results back as return values, or, once you reach [Chapter 5](ch05-00-classes.md), keeping shared state as a property on an object.

## `static` variables inside functions

A function can also remember something between calls. An ordinary local variable is created fresh and destroyed every time the function runs. **A `static` local variable keeps its value from one call to the next, and only that function can see it.**

```php
<?php
declare(strict_types=1);

function nextId(): int
{
    static $id = 0;
    $id++;
    return $id;
}

echo nextId(); // 1
echo nextId(); // 2
echo nextId(); // 3
```

`$id = 0` runs only the first time `nextId()` is called; every later call picks up where the previous one stopped. Nothing outside `nextId()` can read or reset `$id`. Use it for a small counter or a simple cache, when you do not need a full object.

## Garbage collection

You will hear people mention PHP's "garbage collector", usually next to the words "memory leak" or "long-running script". Here is what they mean.

Every value PHP creates, every array and every object, carries a small counter: the number of variables currently pointing at it. **When that count drops to zero, PHP frees the memory immediately.** This happens when the last variable goes out of scope or is reassigned. PHP uses the same counter for copy-on-write, in the [first section of this chapter](ch04-01-copy-on-write.md), to know how many variables share an array.

<img src="images/ch04-refcount-cycle.png" alt="On the left, a box loses its last label, its counter reaches zero and it goes into the bin. On the right, two boxes point at each other with no label attached: their counters never reach zero, and a separate collector has to come and pick them up" width="600">

Counting does not work in one case. When two objects point at each other, they form a cycle: even if no variable points at either of them any more, their counts never reach zero. PHP runs a separate cycle collector from time to time, finds these orphaned cycles, and cleans them up anyway.

**You do not manage memory yourself in PHP.** You may need these terms one day if a long-running script uses more and more memory.
