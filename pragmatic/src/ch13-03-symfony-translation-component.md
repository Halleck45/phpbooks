# Symfony: The Translation Component

The other pages of this chapter cover content written by editors. **With Symfony's Translation component, you translate the application's own interface**: the labels, buttons and error messages in the code.

```bash
composer require symfony/translation
```

```yaml
# translations/messages.en.yaml
welcome_message: "Welcome back, %name%!"
cart.empty: "Your cart is empty."
```

```yaml
# translations/messages.fr.yaml
welcome_message: "Content de vous revoir, %name% !"
cart.empty: "Votre panier est vide."
```

```twig
<h1>{{ 'welcome_message'|trans({'%name%': user.firstName}) }}</h1>
```

```php
$message = $translator->trans('cart.empty');
```

The active locale is set per request, from a URL prefix, a user preference or the `Accept-Language` header. Everything wrapped in `trans()` follows it.

## When to reach for this

Any Symfony application whose interface must speak several languages: labels, validation messages, email templates, navigation.

## When it's the wrong fit

Editorial content such as blog posts or product descriptions. Use [TYPO3's multilingual content trees](ch13-01-typo3-multilingual-trees.md) or [WPML](ch13-02-wordpress-multisite-wpml.md) for that. This component only knows message keys.

> **Under the hood:** Translation files are loaded once and cached as compiled PHP arrays in Symfony's cache directory, so looking up a translated string in production is an array lookup, with no database query.
