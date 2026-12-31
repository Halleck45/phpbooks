# Laravel: Pest, Larastan, and `composer audit`

**Pest** is a testing framework built on PHPUnit, designed so that a test reads close to plain English.

```bash
composer require pestphp/pest --dev --with-all-dependencies
php artisan pest:install
```

```php
it('rejects an order with no items', function () {
    $order = Order::factory()->create();

    expect(fn () => $order->submit())
        ->toThrow(EmptyOrderException::class);
});

it('applies a discount code correctly', function () {
    $order = Order::factory()->create(['total' => 100]);

    $order->applyDiscount('SAVE10');

    expect($order->total)->toBe(90.0);
});
```

```bash
php artisan test
```

**Larastan** wraps PHPStan (see [Symfony's PHPStan/Psalm](ch14-02-symfony-phpunit-phpstan-rector.md) for the framework-agnostic version) with Laravel-specific type knowledge. It catches a call to a method that does not exist on a model, or the wrong type passed to a job, without running the code.

```bash
composer require larastan/larastan --dev
```

```neon
# phpstan.neon
includes:
    - vendor/larastan/larastan/extension.neon
parameters:
    level: 6
    paths: [app]
```

```bash
vendor/bin/phpstan analyse
```

**`composer audit`** checks your installed dependencies against a database of known vulnerabilities. Run it regularly, so you know when a package you depend on gets a CVE.

```bash
composer audit
```

## When to reach for this

Every Laravel project past the prototype stage. **Add tests and static analysis at the start**, because it takes much longer to add them to a large codebase.

## When it's the wrong fit

A prototype that you will throw away. Every other project needs these checks, even under deadline pressure.

> **Under the hood:** PHPStan, and Larastan with it, reads your type hints, including union types, `readonly` properties and enums, and reasons about what is possible without executing anything. With stricter types, it finds more bugs.
