# Laravel: Filesystem Abstraction and S3-Compatible Storage

Laravel's `Storage` facade wraps [League/Flysystem](ch02-06-league-flysystem-standalone.md). **You write the same code for the local disk in development and for S3 in production, and choose between them in the configuration.**

```php
// config/filesystems.php
return [
    'disks' => [
        's3' => [
            'driver' => 's3',
            'key' => env('AWS_ACCESS_KEY_ID'),
            'secret' => env('AWS_SECRET_ACCESS_KEY'),
            'region' => env('AWS_DEFAULT_REGION'),
            'bucket' => env('AWS_BUCKET'),
        ],
    ],
];
```

```php
use Illuminate\Support\Facades\Storage;

// storing an uploaded file
$path = $request->file('avatar')->store('avatars', 's3');

// generating a temporary, signed download link
$url = Storage::disk('s3')->temporaryUrl($path, now()->addMinutes(10));

// reading it back
$contents = Storage::disk('s3')->get($path);
```

Switch `'driver' => 's3'` to `'driver' => 'local'` for development, or point it at a DigitalOcean Spaces or Cloudflare R2 endpoint in production. You do not change the rest of the application.

## When to reach for this

Any feature with user uploads: avatars, attachments, generated PDFs, exported reports. This is the standard way to handle files in a Laravel app.

## When it's the wrong fit

A request for sharing, sync, and collaboration (see [Nextcloud](ch08-01-nextcloud-ready-made-drive.md)). `Storage` only reads and writes files, and has no sharing links, version history or sync client.

> **Under the hood:** `temporaryUrl()` generates a pre-signed URL, a link with a cryptographic signature and an expiration in the query string. S3 validates it, so the user downloads the private file without using your server's bandwidth.
