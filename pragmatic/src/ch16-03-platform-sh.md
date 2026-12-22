# Platform.sh ($): One Deployment Setup for Several Frameworks

**With Platform.sh, you use one configuration format, whether your project uses Laravel, Symfony, WordPress, TYPO3 or something else.** This suits an agency that works with several of the stacks in this book.

```yaml
# .platform.app.yaml
name: app
type: php:8.3
dependencies:
  php:
    composer/composer: "^2"
relationships:
  database: "db:mysql"
hooks:
  build: composer install --no-dev --optimize-autoloader
  deploy: php artisan migrate --force
```

```yaml
# .platform/services.yaml
db:
  type: mysql:8.0
```

```bash
git push platform main
```

Every push creates a full, isolated environment with its own database and its own storage. You can preview a feature branch as a running application without extra setup.

## Pricing

Platform.sh is a paid managed service, billed per project and environment, with no free tier for production use.

## When to reach for this

Agencies or teams running several projects across different PHP frameworks and CMSes, who prefer one deployment workflow for all of them to the framework-specific features of other platforms.

## When it's the wrong fit

A single project committed to one framework for the long term. A framework-native option like [Forge](ch16-01-laravel-forge-vapor.md) or [managed WordPress hosting](ch16-04-wordpress-managed-hosting.md) is simpler, and often cheaper, for that one case.

> **Under the hood:** The per-branch environment model works because Platform.sh treats infrastructure as versioned configuration next to your code. You pin the version of the database and other services there, as `composer.lock` does for your PHP dependencies.
