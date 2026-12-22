# Nextcloud: All-in-One Docker Deployment

To install [Nextcloud](ch08-01-nextcloud-ready-made-drive.md) by hand, you configure a web server, PHP-FPM, a database, Redis, a reverse proxy with valid TLS and a background cron job, and you can make a security mistake in any of them. **With Nextcloud's All-in-One (AIO) Docker image, you get all of these already configured, as a set of containers.**

```bash
docker run \
  --name nextcloud-aio-mastercontainer \
  --restart always \
  -p 8080:8080 \
  -v nextcloud_aio_mastercontainer:/mnt/docker-aio-config \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  nextcloud/all-in-one:latest
```

The container's web interface then walks you through TLS certificates, the optional apps to enable (including Talk's high-performance backend, covered in [Real-Time Features](ch07-03-nextcloud-talk.md)) and backup configuration.

Updates to Nextcloud and to each enabled app go through the same interface:

```bash
# update the mastercontainer image, then trigger an update from its UI
docker pull nextcloud/all-in-one:latest
docker stop nextcloud-aio-mastercontainer
docker rm nextcloud-aio-mastercontainer
# re-run the original docker run command to restart it on the new image
```

## When to reach for this

Self-hosting Nextcloud for ongoing use, for a small team or a whole organization. The Nextcloud team maintains the security configuration of the image.

## When it's the wrong fit

A quick local evaluation, where the plain Docker image (see [Nextcloud: A Ready-Made Drive](ch08-01-nextcloud-ready-made-drive.md)) is quicker to start and delete, or an environment where you cannot use Docker.

> **Under the hood:** The mastercontainer manages the other containers through the Docker socket. It updates the services that depend on each other (the app, the database, the proxy) in the right order.
