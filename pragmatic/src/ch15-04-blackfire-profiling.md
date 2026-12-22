# Blackfire ($): Finding the Bottleneck

Before you apply any fix in this chapter, find out what is slow. If you add a cache in front of a query that was not the bottleneck, you gain nothing. **Blackfire profiles a real request and shows where the time and memory went, function by function.**

```bash
composer require blackfire/php-sdk --dev
blackfire run php artisan test
```

Or, for a live request, wrap it directly:

```bash
blackfire curl https://example.com/checkout
```

The profile is a call graph: which function called which, how long each took, how many times it ran. You can spot common problems in it: an N+1 query loop, an external API called on every iteration when once would do, or a template that takes most of the request time.

```php
// what profiling often reveals: 200 queries where one would do
foreach ($orders as $order) {
    echo $order->customer->name; // N+1: one query per order
}

// the fix, informed by the profile rather than a guess
$orders = Order::with('customer')->get();
```

## Pricing

Blackfire has a free tier for individual use. Team collaboration and continuous profiling in CI are paid, hence the `$` for anything beyond solo, occasional use.

## When to reach for this

When a page or an endpoint is slow and you cannot find the cause by reading the code.

## When it's the wrong fit

A page nobody has complained about and no metric has flagged.

> **Under the hood:** Blackfire is a PHP extension that hooks into the Zend Engine's function call mechanism and times every call transparently. This slows the request down, so you profile one request on demand and not all production traffic.
