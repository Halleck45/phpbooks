# Symfony: EasyAdmin and Sonata

With Symfony you have two established options. **Use EasyAdmin to get a simple admin screen quickly, and Sonata for a complex admin panel that you will keep developing.**

**EasyAdmin** generates a clean CRUD interface from a Doctrine entity with minimal configuration.

```bash
composer require easycorp/easyadmin-bundle
php bin/console make:admin:dashboard
php bin/console make:admin:crud
```

```php
use EasyCorp\Bundle\EasyAdminBundle\Config\Crud;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;
use EasyCorp\Bundle\EasyAdminBundle\Field\MoneyField;

class ProductCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return Product::class;
    }

    public function configureFields(string $pageName): iterable
    {
        yield TextField::new('name');
        yield MoneyField::new('price')->setCurrency('USD');
        yield AssociationField::new('category');
    }
}
```

**Sonata Admin** is older and more extensible. You write more configuration at the start, and in exchange you can set up complex permission rules, nested admin relationships, and workflows that EasyAdmin was not designed for.

## When to reach for each

EasyAdmin for most internal tools: it is quick to set up and enough for CRUD screens. Sonata when the admin panel has complex permissions or deeply nested relationships.

## When it's the wrong fit

A public, customer-facing dashboard, as with [Filament](ch05-01-laravel-filament.md). Both tools are built for trusted internal users.

> **Under the hood:** Both bundles read Doctrine's entity metadata (the same attributes that define your database schema) to infer field types. A `price` column typed as `decimal` in your entity becomes a numeric field in the admin with no extra declaration, because the framework already knows the type.
