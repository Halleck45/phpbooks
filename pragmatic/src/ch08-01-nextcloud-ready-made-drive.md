# Nextcloud: A Ready-Made Drive

When the client wants "our own Dropbox," do not build one. **Nextcloud is a complete self-hosted file sync and sharing platform, written in PHP.** It includes desktop and mobile sync clients, sharing links with expiration and passwords, version history, and a permissions model.

```bash
docker run -d -p 8080:80 \
  -v nextcloud:/var/www/html \
  nextcloud
```

For a production setup with the reverse proxy, database, and Redis cache already wired, the All-in-One Docker image (see [Shipping to Production](ch16-05-nextcloud-aio-docker.md)) is the officially recommended path.

Once it runs, you manage users and storage from the command line:

```bash
php occ user:add jane.doe
php occ user:add-app-password jane.doe --group=editors
php occ files:external:create "shared-drive" local null::null -c datadir=/mnt/shared
```

When a client needs something the built-in feature set does not cover, you write an app in Nextcloud's plugin system, the same architecture behind [Nextcloud Talk](ch07-03-nextcloud-talk.md), instead of forking the platform.

## When to reach for this

A client who wants their own file storage and sharing system, especially a client whose data residency or privacy requirements rule out Google Drive and Dropbox.

## When it's the wrong fit

A feature such as "let users upload a profile picture" or "attach a PDF to this order." Handle those uploads in your application (see [Laravel: Filesystem Abstraction and S3-Compatible Storage](ch08-02-laravel-filesystem-s3.md)).

> **Under the hood:** Nextcloud's sync relies on chunked uploads and ETags to detect what changed since the last sync, so a client does not transfer everything again. Apps built on Nextcloud use the same sync.
