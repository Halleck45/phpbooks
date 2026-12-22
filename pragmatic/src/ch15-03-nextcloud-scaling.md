# Nextcloud: Scaling a Self-Hosted Platform

When you host a platform like [Nextcloud](ch08-01-nextcloud-ready-made-drive.md) yourself, someone on your team has to scale it as the number of users grows.

**Take each step below only when you have measured the bottleneck it fixes.** They are in the order an organization usually meets them after outgrowing a single small server:

```bash
# 1. Move sessions and caching to Redis instead of the filesystem
php occ config:system:set redis host --value=redis.internal
php occ config:system:set memcache.distributed --value='\OC\Memcache\Redis'

# 2. Move file storage to S3-compatible object storage instead of local disk
php occ config:system:set objectstore class --value='\OC\Files\ObjectStore\S3'

# 3. Add read replicas and split heavy background jobs onto dedicated workers
php occ background:cron
```

Add Redis when concurrent users start waiting on file-based session locks. Add object storage when the local disk fills up, or when one server's I/O becomes the limit. Add separate workers when scheduled tasks, such as the file previews Nextcloud generates on its own, start competing with live users for CPU.

If you do not want to manage this yourself, you have two supported options: the All-in-One Docker image (see [Nextcloud: All-in-One Docker Deployment](ch16-05-nextcloud-aio-docker.md)) or Nextcloud's own hosted offering, for a subscription.

## When to reach for this

A Nextcloud instance that has grown from a pilot team to an organization-wide rollout, where the single-server setup shows measured strain.

## When it's the wrong fit

A small team's instance, comfortably within the range of one well-specced server. Redis and object storage would only give you more to maintain.

> **Under the hood:** Nextcloud's storage abstraction is built on Flysystem-style adapters (see [League/Flysystem](ch02-06-league-flysystem-standalone.md)). Because the code goes through these adapters, you can move from local disk to S3 without changing it.
