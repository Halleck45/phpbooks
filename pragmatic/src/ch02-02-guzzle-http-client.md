# Talking to Other APIs: Guzzle

To talk to another service, you usually send HTTP requests and handle the responses. **PHP developers have commonly used Guzzle for that for over a decade**, and it behaves the same inside a framework and in a forty-line script.

```bash
composer require guzzlehttp/guzzle
```

```php
<?php
require 'vendor/autoload.php';

use GuzzleHttp\Client;

$client = new Client(['base_uri' => 'https://api.example.com']);

$response = $client->get('/users/42', [
    'headers' => ['Authorization' => 'Bearer ' . getenv('API_TOKEN')],
]);

$user = json_decode($response->getBody()->getContents(), true);
echo $user['name'];
```

With Guzzle you can also configure retries and timeouts, stream large responses, and send concurrent requests.

```php
use GuzzleHttp\Promise\Utils;

$promises = [
    'users' => $client->getAsync('/users'),
    'orders' => $client->getAsync('/orders'),
];

$results = Utils::unwrap($promises);
```

## When to reach for this

Any script or service that calls a third-party API and isn't already inside a framework with its own HTTP client. Laravel's `Http` facade and Symfony's `HttpClient` component wrap the same ideas, and either is a fine choice if you are already there. Choose Guzzle when you don't know yet what the rest of the project will look like.

## When it's the wrong fit

Deep inside Laravel, `Http::get(...)` is Guzzle under a friendlier syntax. You will rarely need to use Guzzle directly.

> **Under the hood:** Guzzle and most PHP HTTP clients speak PSR-7 and PSR-18, standard interfaces for HTTP messages and clients. A library written against these interfaces can use any client that implements them.
