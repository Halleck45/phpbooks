# Built-in Interfaces: Countable, ArrayAccess, IteratorAggregate

By default, you cannot call `count()` on your own object or read it with square brackets, and a `foreach` only goes through its public properties. **By implementing three built-in interfaces, you can use this syntax with your objects, as with an array.**

You implement them like the interfaces of [Chapter 11](ch11-00-interfaces-and-traits.md), and PHP calls their methods for you.

<img src="images/ch20-three-sockets.png" alt="An object drawn as a box with three sockets on its side, each receiving a plug from a piece of PHP syntax: count(), square brackets, and foreach" width="560">

## `Countable`

**Implement a `count()` method, and PHP's built-in `count()` function calls it for you.**

```php
<?php

class Playlist implements Countable
{
    private array $tracks = [];

    public function add(string $track): void
    {
        $this->tracks[] = $track;
    }

    public function count(): int
    {
        return count($this->tracks);
    }
}

$playlist = new Playlist();
$playlist->add('Track One');
$playlist->add('Track Two');

echo count($playlist); // 2
```

You could also call `$playlist->count()`. With `count($playlist)`, you use the object in the same way as an array.

## `ArrayAccess`

**Implement the four methods of `ArrayAccess`, and you can use square brackets on your object.**

```php
<?php

class Config implements ArrayAccess
{
    private array $values = [];

    public function offsetExists(mixed $offset): bool
    {
        return isset($this->values[$offset]);
    }

    public function offsetGet(mixed $offset): mixed
    {
        return $this->values[$offset] ?? null;
    }

    public function offsetSet(mixed $offset, mixed $value): void
    {
        $this->values[$offset] = $value;
    }

    public function offsetUnset(mixed $offset): void
    {
        unset($this->values[$offset]);
    }
}

$config = new Config();
$config['debug'] = true;

echo $config['debug'] ? "on\n" : "off\n"; // on
echo isset($config['missing']) ? "yes\n" : "no\n"; // no
```

PHP calls one of the four methods depending on what you write. `offsetSet` runs for `$config['debug'] = true`, `offsetGet` for reading `$config['debug']`, `offsetExists` for `isset($config[...])`, and `offsetUnset` for `unset($config[...])`. `Config` is still an ordinary object with a private array. You can use this for a configuration object or a collection, for example.

Try it: make `offsetSet` throw when `$offset` is not a string. You use the object in the same way, but it now refuses a key that a plain array would have accepted.

## `IteratorAggregate`

With the third, you can use your object in a `foreach`. **Implement `getIterator()`, and return something PHP can loop over**, such as a `Generator` from [Chapter 15](ch15-02-generators.md).

```php
<?php

class Playlist implements IteratorAggregate
{
    private array $tracks = [];

    public function add(string $track): void
    {
        $this->tracks[] = $track;
    }

    public function getIterator(): Generator
    {
        foreach ($this->tracks as $track) {
            yield $track;
        }
    }
}

$playlist = new Playlist();
$playlist->add('Track One');
$playlist->add('Track Two');

foreach ($playlist as $track) {
    echo "{$track}\n";
}
```

```console
$ php playlist.php
Track One
Track Two
```

There is also an `Iterator` interface, where you write methods such as `current()`, `next()` and `valid()` yourself. `IteratorAggregate` is simpler, so use it unless you need that control.

You can implement all three interfaces in one class. You then use the object much like an array, and you can still check the values inside its methods.
