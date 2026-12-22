# Symfony: PHPUnit, PHPStan/Psalm, and Rector

**With Symfony, you write tests with PHPUnit, and Symfony's own test classes** boot the kernel and let you make requests against it.

```bash
composer require symfony/test-pack --dev
```

```php
class OrderControllerTest extends WebTestCase
{
    public function testSubmittingAnEmptyOrderFails(): void
    {
        $client = static::createClient();
        $client->request('POST', '/orders/1/submit');

        $this->assertResponseStatusCodeSame(422);
    }
}
```

```bash
php bin/phpunit
```

**PHPStan**, or the similar tool Psalm, analyzes code without running it. It catches type errors, unreachable code and calls to methods that do not exist, before they become runtime bugs. Both work outside Symfony too, on the [standalone components](ch02-00-standalone-components.md) from earlier in this book.

```bash
composer require phpstan/phpstan --dev
vendor/bin/phpstan analyse src --level=8
```

**Rector** automates upgrades and refactors. Give it a target PHP or Symfony version and it rewrites the affected code in all your files.

```bash
composer require rector/rector --dev
```

```php
// rector.php
return RectorConfig::configure()
    ->withPaths([__DIR__ . '/src'])
    ->withSets([SymfonySetList::SYMFONY_64]);
```

```bash
vendor/bin/rector process
```

## When to reach for this

Any Symfony project, at any size. **Use Rector for a major Symfony or PHP upgrade**, when you have too many files to edit by hand.

## When it's the wrong fit

Rector on a codebase with no tests at all. You need tests to check that its changes did not alter the behavior.

> **Under the hood:** Rector parses your code into an AST (Abstract Syntax Tree), the same structure PHP's engine builds before execution, applies a rule to it, and prints modified PHP back out. It applies fixed rules and does not use a language model.
