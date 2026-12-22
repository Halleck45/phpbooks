# Catching It in Production: Sentry and Flare ($)

Your tests and static analysis will not find every bug, because users do things you did not anticipate. **With error tracking, you get an alert with a stack trace when an error happens in production**, instead of a support email that says "it's broken."

**Sentry** works across every framework in this book, with SDKs for Laravel, Symfony and plain PHP.

```bash
composer require sentry/sentry-laravel
php artisan sentry:publish --dsn=your-dsn-here
```

```php
try {
    $order->submit();
} catch (\Throwable $e) {
    \Sentry\captureException($e);
    throw $e;
}
```

Uncaught exceptions are captured automatically once the SDK is installed. The manual call above is for an error you handle gracefully but still want to know about.

**Flare ($)**, from Spatie in the Laravel ecosystem, is scoped to Laravel and adds framework-aware context to every report: which route, which query, which job, next to the stack trace.

```bash
composer require spatie/laravel-flare
```

## Pricing

Sentry has a usable free tier for small projects and a paid plan as event volume grows. Flare is a paid product with a free trial and no free tier for ongoing use. The `$` in the title applies to Flare, and to Sentry beyond the free tier.

## When to reach for this

Any application in production. You will spend less time debugging than if you wait for users to describe the bug.

## When it's the wrong fit

A prototype, or an internal tool with a handful of users who will ping you directly when something breaks.

> **Under the hood:** These tools hook into PHP's own exception and error handlers (`set_exception_handler()`, `set_error_handler()`). You therefore install them with a few lines of bootstrap code.
