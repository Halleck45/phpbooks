# Attributes

Frameworks sometimes need information about your code: this method is a test, this property corresponds to a database column, this method handles `GET /users`. Before PHP 8, you wrote that information in a docblock comment, and the framework read it. PHP ignored it, so a typo did not cause any error.

**Since PHP 8, you can write it as an attribute, `#[SomethingLikeThis]`, just above the class, method or property.**

## Defining and attaching an attribute

An attribute is a class with `#[Attribute]` above it:

```php
<?php

#[Attribute]
class Route
{
    public function __construct(
        public readonly string $method,
        public readonly string $path,
    ) {
    }
}
```

Then add it to a method with the `#[...]` syntax:

```php
<?php

class UserController
{
    #[Route(method: 'GET', path: '/users')]
    public function index(): string
    {
        return 'List of users';
    }

    #[Route(method: 'POST', path: '/users')]
    public function store(): string
    {
        return 'User created';
    }
}
```

If you run this file, nothing happens. **PHP stores the attribute with the method, but does nothing with it until some code reads it.**

<img src="images/ch20-attribute-tag.png" alt="A method drawn as a box with a luggage tag reading Route hanging from it; a magnifying glass labeled Reflection reads the tag and an arrow leads to a small routing table entry, GET /users to index" width="600">

## Reading attributes with Reflection

**To read attributes, use Reflection, from earlier in this chapter**, and call `getAttributes()`:

```php
<?php

$reflection = new ReflectionClass(UserController::class);

foreach ($reflection->getMethods() as $method) {
    foreach ($method->getAttributes(Route::class) as $attribute) {
        $route = $attribute->newInstance();
        echo "{$route->method} {$route->path} -> {$method->getName()}()\n";
    }
}
```

```console
$ php routes.php
GET /users -> index()
POST /users -> store()
```

`getAttributes(Route::class)` finds every `Route` attribute on a method. `newInstance()` constructs it, running the constructor with the arguments you wrote in `#[Route(...)]`, and hands back a real `Route` object with `method` and `path` properties. A framework can build its list of routes in this way, by reading the `Route` attributes of your controllers, and you do not have to write them in a separate configuration file.

## Attributes in frameworks

You saw PHPUnit's `#[Test]` and `#[Group]` in [Chapter 12](ch12-00-testing.md), and they work in the same way. You also write attributes for routes in Symfony, and to map properties to database columns with Doctrine.

You may never write an attribute class of your own, but you will often use the ones of your framework.
