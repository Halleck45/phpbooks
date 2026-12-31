# WordPress: Multisite and WPML

**With WordPress, use Multisite for several distinct sites, and a translation plugin for one site in several languages.** Choose carefully, because it is expensive to move from one to the other later.

**"We have several distinct sites that should share users and plugins."** For example, several national subsidiaries have their own content and design. Use WordPress Multisite: one install runs a network of separate sites, which share code and users and keep their own content.

```bash
wp core multisite-convert
wp site create --slug=fr --title="Example France"
wp site create --slug=de --title="Example Germany"
```

**"We have one site that needs to exist in several languages."** With Multisite, you would have to maintain separate copies of every page by hand. A translation plugin such as WPML keeps one site with linked translations of each page:

```bash
wp plugin install sitepress-multilingual-cms --activate
wp wpml language add fr de
```

```php
// getting a translated post ID for the current language
$translated_id = apply_filters('wpml_object_id', $post_id, 'post', true);
```

## When to reach for each

Multisite when the sites differ beyond translation: different design, different content strategy, a different admin team per country. WPML when you have the same site and the same content in more than one language.

## When it's the wrong fit

Multisite as a translation tool, or WPML to run separate, independently managed sites. After a year of content, you would have a lot of work to change the structure.

> **Under the hood:** Multisite works by adding a `blog_id` to WordPress's core tables and routing requests through a network-aware bootstrap. WPML adds its own linking table between translated posts and keeps WordPress's single-site structure.
