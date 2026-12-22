# Nextcloud Talk: Real-Time Built Into a Larger Platform

Nextcloud Talk is a chat and video calling app inside Nextcloud, a PHP application. It is a useful example even if you never use Nextcloud. **Its developers keep accounts, permissions and chat in PHP, and use a separate service for audio and video at scale.**

Talk installs as an app inside any Nextcloud instance:

```bash
php occ app:install spreed
php occ app:enable spreed
```

For chat, Talk relies on the same polling and Server-Sent Event techniques as the rest of this chapter. For audio and video calls at scale, it hands off to a dedicated High-Performance Backend, a separate signaling server, so that the media does not go through PHP:

```bash
php occ talk:signaling:add wss://signaling.example.com "shared-secret-here"
```

You can split your own application the same way.

## When to reach for this

Use it as an example of architecture when your real-time feature needs video or audio: manage accounts and permissions in PHP, and use a dedicated service for the media transport. It is not a package you can install into your own project.

## When it's the wrong fit

If the question is whether to self-host Nextcloud for your organization (see [Shipping File Storage and Collaboration](ch08-01-nextcloud-ready-made-drive.md)), Talk is one of the apps you can enable on it.

> **Under the hood:** Nextcloud's app system lets a feature like Talk be installed, updated, and disabled independently of the core, using PHP's own package and autoloading conventions. WordPress plugins and Symfony bundles work in a similar way.
