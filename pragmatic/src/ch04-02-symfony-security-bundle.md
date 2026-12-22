# Symfony: The Security Bundle

**With Symfony, you describe in YAML how users are loaded, how passwords are checked, and which routes need which role, and the framework enforces it on every request.**

```bash
composer require symfony/security-bundle
```

```yaml
# config/packages/security.yaml
security:
  password_hashers:
    App\Entity\User: 'auto'

  providers:
    app_user_provider:
      entity:
        class: App\Entity\User
        property: email

  firewalls:
    main:
      lazy: true
      provider: app_user_provider
      form_login:
        login_path: app_login
        check_path: app_login
      logout:
        path: app_logout

  access_control:
    - { path: ^/admin, roles: ROLE_ADMIN }
    - { path: ^/account, roles: ROLE_USER }
```

The Maker Bundle generates the matching entity, form, and controller in one command:

```bash
composer require symfony/maker-bundle --dev
php bin/console make:user
php bin/console make:auth
php bin/console make:migration
php bin/console doctrine:migrations:migrate
```

Inside a controller, you check a permission with one attribute:

```php
class AdminController extends AbstractController
{
    #[IsGranted('ROLE_ADMIN')]
    public function dashboard(): Response
    {
        // only reachable by ROLE_ADMIN users; Symfony enforces it before this runs
    }
}
```

## When to reach for this

Any Symfony application. If you write your own session authentication next to the Security Bundle, you risk introducing bugs that its maintainers have already fixed.

## When it's the wrong fit

I know of no Symfony application where you should avoid it. For an API-only app that authenticates with tokens instead of sessions, keep the Security Bundle and configure a different authenticator (an API token authenticator instead of `form_login`).

> **Under the hood:** `#[IsGranted]` is a PHP 8 attribute, metadata attached to the method and read by Symfony at runtime through reflection. Elsewhere in the framework, you also use attributes for routing, validation, and serialization, instead of separate configuration files.
