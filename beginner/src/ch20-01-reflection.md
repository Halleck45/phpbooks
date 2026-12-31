# Magic Constants and Reflection

Sometimes you need information about the code itself while it runs. For example, you may want to write the name of the current method to a log, or list the methods of a class. **For the first, you use a magic constant; for the second, PHP's Reflection classes.**

## Magic constants

Here is a logger:

```php
<?php

class Logger
{
    public function warn(string $message): void
    {
        echo __CLASS__ . '::' . __FUNCTION__ . " at line " . __LINE__ . ": {$message}\n";
    }
}

(new Logger())->warn('Disk space low');
```

```console
$ php logger.php
Logger::warn at line 7: Disk space low
```

**`__CLASS__`, `__FUNCTION__` and `__LINE__` are filled in by PHP before the code runs, with the name of the class, the name of the function and the line where they appear.** Two more do the same job: `__METHOD__` gives both names at once, as `Class::method`, and `__FILE__` gives the full path of the current file.

They are called magic because their value depends on where you write them. Try it: push the `echo` line down with a blank line above it and run again. The `7` becomes an `8`.

If someone renames the method later, the log message will still show the right name.

## Reflection

**With Reflection, you can get information about any class while the program runs: its methods, its properties, and their types.**

```php
<?php

class UserRepository
{
    public function find(int $id): ?string
    {
        return "User #{$id}";
    }

    public function save(string $name): void
    {
        // ...
    }

    private function connect(): void
    {
        // ...
    }
}

$reflection = new ReflectionClass(UserRepository::class);

foreach ($reflection->getMethods(ReflectionMethod::IS_PUBLIC) as $method) {
    echo $method->getName() . "\n";
}
```

```console
$ php reflect.php
find
save
```

`ReflectionClass` has methods such as `getMethods()`, `getProperties()` and `getConstructor()`. They return other objects, such as `ReflectionMethod` or `ReflectionProperty`, which tell you a method's parameters and their types, or whether a property is `readonly`. Here, `ReflectionMethod::IS_PUBLIC` excludes `connect()`, which is private. You also use Reflection to read attributes, covered later in this chapter.

<img src="images/ch20-reflection-xray.png" alt="A closed box labeled UserRepository seen through an X-ray screen that reveals its three methods, find, save and connect, with connect drawn behind a small padlock" width="560">

## Who uses Reflection

You will rarely write `new ReflectionClass(...)` yourself. **Developers of frameworks and tools use Reflection to work with your classes**: PHPUnit uses it to find your test methods, and Laravel and Symfony use it to read a constructor's parameters and create the objects it needs.
