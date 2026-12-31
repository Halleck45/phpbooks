# Pusher ($): Managed WebSockets Without Running Your Own Server

Pusher runs the WebSocket infrastructure for you. **Instead of operating [Reverb](ch07-01-laravel-reverb-livewire.md) or [Mercure](ch07-02-symfony-ux-turbo-mercure.md) yourself, you call an API and install an npm package.**

```bash
composer require pusher/pusher-php-server
```

```php
$pusher = new Pusher\Pusher(
    getenv('PUSHER_KEY'),
    getenv('PUSHER_SECRET'),
    getenv('PUSHER_APP_ID'),
    ['cluster' => 'us2', 'useTLS' => true],
);

$pusher->trigger('orders-channel', 'order.shipped', [
    'order_id' => $order->id,
    'status' => 'shipped',
]);
```

Laravel's broadcasting system was built with Pusher as its original target, and it still swaps in for Reverb with the same event classes and the same `broadcast()` call. Only a config value changes:

```ini
# .env
BROADCAST_CONNECTION=pusher
```

## Pricing

Pusher bills by concurrent connections and messages per day. The free tier covers development and small production apps; past that, the monthly cost grows with traffic.

## When to reach for this

A team that does not want to operate WebSocket infrastructure at all, or a project with traffic so unpredictable that you would rather not size a Reverb server or a Mercure hub yourself.

## When it's the wrong fit

Predictable, modest real-time traffic. Reverb and Mercure are free and self-hosted, and cost nothing beyond the server you are probably already running.

> **Under the hood:** Because Laravel's broadcasting abstraction was designed against Pusher's API shape, you switch from Pusher to Reverb by changing the configuration. You can therefore start with one and move to the other later.
