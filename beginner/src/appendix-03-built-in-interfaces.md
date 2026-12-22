# C - Built-in Interfaces and Magic Methods

This appendix has two tables: the built-in interfaces that you can implement to use PHP's syntax with your objects, and the magic methods that PHP calls for you.

## Built-in interfaces

| Interface | What you can do when you implement it |
|---|---|
| `Countable` | Your objects work with `count()` |
| `ArrayAccess` | Your objects support `$obj[$key]` syntax: read, write, isset, and unset |
| `Iterator` | Your objects work directly in `foreach`, with full control over the iteration |
| `IteratorAggregate` | Your objects work in `foreach` by delegating to another iterator, usually a `Generator` |
| `Stringable` | Your objects can be used anywhere a string is expected |

`Stringable` was added in PHP 8. You rarely need to write `implements Stringable`, since PHP adds it to any class that has a `__toString()` method. Use it as a type when a function accepts any object that can be converted to a string.

You will find examples of `Countable`, `ArrayAccess` and `IteratorAggregate` in [Chapter 20](ch20-02-built-in-interfaces.md).

## Magic methods

| Method | Called when |
|---|---|
| `__construct` | An object is created |
| `__destruct` | An object is about to be destroyed |
| `__get` | Reading an inaccessible or undefined property |
| `__set` | Writing to an inaccessible or undefined property |
| `__call` | Calling an inaccessible or undefined instance method |
| `__callStatic` | Calling an inaccessible or undefined static method |
| `__toString` | The object is used in a string context |
| `__invoke` | The object is called as if it were a function |
| `__clone` | The object is duplicated with `clone` |

[Chapter 17](ch17-03-magic-methods.md) explains when to use them, and when to avoid them.
