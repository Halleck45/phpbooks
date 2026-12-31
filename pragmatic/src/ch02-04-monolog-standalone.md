# Logging: Monolog

When a script fails while nobody is watching, you need a log to know what happened. **Many PHP frameworks use Monolog**: Laravel's `Log` facade and Symfony's `logger` service both rely on it. If you also use it in your standalone scripts, all your projects log in the same format.

```bash
composer require monolog/monolog
```

```php
<?php
require 'vendor/autoload.php';

use Monolog\Level;
use Monolog\Logger;
use Monolog\Handler\StreamHandler;
use Monolog\Handler\RotatingFileHandler;

$log = new Logger('import-job');
$log->pushHandler(new StreamHandler('php://stdout', Level::Info));
$log->pushHandler(new RotatingFileHandler(__DIR__ . '/logs/import.log', 14, Level::Debug));

$log->info('Import started', ['file' => 'users.csv']);

try {
    // ... do the work ...
} catch (\Throwable $e) {
    $log->error('Import failed', ['exception' => $e]);
}
```

You can write to several places from one logger: the console, a rotating file, a service like Sentry (see [Catching It in Production](ch14-05-sentry-flare-error-tracking.md)). Add one handler per destination.

## When to reach for this

Any script or service that runs outside a request and response cycle: a queue worker, a cron job, a CLI import.

## When it's the wrong fit

Inside Laravel or Symfony, use the framework's own `Log` facade or `logger` service. They are Monolog underneath, already configured with sensible handlers, and consistent with how the rest of the app logs.

> **Under the hood:** Monolog implements PSR-3, the standard logging interface most PHP frameworks and libraries expect. A library that asks for a PSR-3 logger in its constructor therefore accepts Monolog or a framework's wrapper around it.
