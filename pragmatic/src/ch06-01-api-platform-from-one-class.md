# API Platform: A Full API From One PHP Class

**With API Platform, you add one attribute to a class and get a documented API for it.**

```php
<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ApiResource]
class Product
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column]
    public ?int $id = null;

    #[ORM\Column(length: 255)]
    public string $name;

    #[ORM\Column]
    public float $price;
}
```

With no further code you get:

- `GET /api/products` and `GET /api/products/{id}`
- `POST /api/products`, `PUT`, and `DELETE`, with request validation
- An interactive OpenAPI/Swagger documentation page at `/api/docs`
- A GraphQL endpoint at `/api/graphql`, if the GraphQL package is installed

To restrict the operations or add filters, configure attributes on the same class:

```php
#[ApiResource(
    operations: [new GetCollection(), new Get(), new Post(security: 'is_granted("ROLE_ADMIN")')],
)]
#[ApiFilter(SearchFilter::class, properties: ['name' => 'partial'])]
class Product
{
    // ...
}
```

## When to reach for this

A project where the API *is* the product, or a data model still evolving fast enough that hand-maintaining matching controllers, serializers, and docs for every change would slow you down.

## When it's the wrong fit

An API with one or two endpoints and no plan to grow. You would spend more time learning and setting up API Platform than writing two controller methods.

> **Under the hood:** PHP attributes are readable at runtime through reflection. API Platform inspects your class, its properties, and their types, then generates routing, validation, and an OpenAPI schema from the class alone.
