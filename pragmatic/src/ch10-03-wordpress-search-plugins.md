# WordPress: Search Plugins and When to Reach for Elasticsearch

WordPress's built-in search is a `LIKE` query against post titles and content. It has little relevance ranking and no typo tolerance, and it slows down once a site has thousands of posts.

**To improve it quickly, install a plugin that replaces the built-in query. You do not change your templates.**

```bash
wp plugin install relevanssi --activate
```

Relevanssi reindexes existing content and takes over the search query. You get relevance scoring and fuzzy matching.

For larger sites, or ones that need faceted filtering (category and price range together, for instance), an Elasticsearch-backed plugin swaps the search backend entirely:

```bash
wp plugin install elasticpress --activate
wp elasticpress index --setup
```

```php
$args = [
    's' => 'wireless mouse',
    'post_type' => 'product',
];
$query = new WP_Query($args); // ElasticPress intercepts this transparently
```

You keep using `WP_Query`, and ElasticPress gets the results from Elasticsearch instead of MySQL.

## When to reach for this

Relevanssi for most sites where users complain about the quality of the results. ElasticPress once the site has enough content, or complex enough filtering, that even a smarter SQL query will not be fast or flexible enough.

## When it's the wrong fit

A small site with a few dozen pages, where the default search is fast enough and nobody has complained.

> **Under the hood:** `WP_Query` is WordPress's central abstraction for "get me some posts," used by nearly every theme and plugin. ElasticPress hooks into that class and redirects the query, so you rarely have to rewrite theme code.
