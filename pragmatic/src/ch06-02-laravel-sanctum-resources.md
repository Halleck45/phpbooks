# Laravel: Sanctum, Resources, and API Versioning

With Laravel, you do more by hand than with [API Platform](ch06-01-api-platform-from-one-class.md). **You write the routes, controllers, and response shapes yourself, which takes a little more code per endpoint and gives you control over each one.**

**Sanctum** handles authentication for SPA and mobile clients (session-based) and for third-party consumers (token-based), from one package.

```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

```php
// issuing a token
$token = $user->createToken('mobile-app')->plainTextToken;

// protecting a route
Route::middleware('auth:sanctum')->get('/api/user', fn (Request $r) => $r->user());
```

**API Resources** shape a model into a consistent JSON response. You can then rename a database column without changing your public API:

```php
class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'price_usd' => number_format($this->price, 2),
        ];
    }
}

// in a controller
return ProductResource::collection(Product::paginate());
```

For **versioning**, a route prefix is usually enough:

```php
Route::prefix('v1')->group(base_path('routes/api_v1.php'));
Route::prefix('v2')->group(base_path('routes/api_v2.php'));
```

## When to reach for this

The default for a Laravel project that exposes an API next to a web app, or a small to medium standalone API where control over each response matters more than generating the code.

## When it's the wrong fit

A large, fast-moving data model where you would spend too much time maintaining one Resource class per model. Use [API Platform](ch06-01-api-platform-from-one-class.md) for that.

> **Under the hood:** Sanctum stores API tokens hashed, like passwords, but with PHP's `hash()` function and not `password_hash()`. Tokens are long random strings that nobody can guess, so a fast hash is enough here.
