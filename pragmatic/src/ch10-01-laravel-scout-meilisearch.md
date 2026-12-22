# Laravel: Scout With Meilisearch or Algolia ($)

Scout adds full-text search to Eloquent models. **Every time a model is saved, updated or deleted, Scout updates the search index for you**, so you do not write any synchronisation code.

```bash
composer require laravel/scout meilisearch/meilisearch-php
```

```php
class Product extends Model
{
    use Searchable;

    public function toSearchableArray(): array
    {
        return ['name' => $this->name, 'description' => $this->description];
    }
}

// searching
$results = Product::search('wireles mouse')->get();
```

Despite the typo in "wireles", the search returns the mouse, because the search engine tolerates typos and ranks results by relevance.

**Meilisearch** is open source and self-hosted: a single binary with sensible defaults.

```bash
docker run -p 7700:7700 getmeili/meilisearch
```

**Algolia** is the managed, paid alternative. You keep the same Scout code and run no infrastructure.

```bash
composer require algolia/scout-extended
```

```php
// config/scout.php
return [
    'driver' => env('SCOUT_DRIVER', 'algolia'),
];
```

## Pricing

Meilisearch is free to self-host. Algolia bills by search volume and records indexed, with a free tier for small projects. The same Scout code works with either, so choose between running it yourself and paying for it.

## When to reach for this

Any Laravel app with a search box over more than a trivial amount of data: a product catalog, a documentation site, a directory of listings.

## When it's the wrong fit

A search need simple enough that an indexed column and a basic `LIKE` query do the job. You would only add a server to maintain.

> **Under the hood:** Scout's driver system is a plain PHP interface; Meilisearch and Algolia drivers both implement the same handful of methods (`update`, `delete`, `search`). You can therefore switch between them in the configuration.
