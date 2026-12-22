# WordPress: Block Themes and the Site Editor

WordPress still runs a large share of the content web, and it has changed a lot in recent years. **With block themes and the Site Editor, a client builds and rearranges whole page layouts, headers, and footers visually**, in the same block editor they already use for posts. You don't write a PHP template for common layout changes.

```bash
wp core download --path=my-site
cd my-site
wp config create --dbname=my_site --dbuser=root --dbpass=
wp core install --url=localhost:8080 --title="My Site" --admin_user=admin --admin_password=admin --admin_email=you@example.com
wp theme install twentytwentyfive --activate
```

Your job in a block theme is mostly `theme.json`: the color palette, the spacing scale, and the typography the client may choose from. Whatever they rearrange, they choose from colors and fonts you defined.

```json
{
  "version": 2,
  "settings": {
    "color": {
      "palette": [
        { "slug": "brand-primary", "color": "#1d4ed8", "name": "Brand Primary" },
        { "slug": "brand-ink", "color": "#111827", "name": "Ink" }
      ]
    },
    "typography": {
      "fontSizes": [
        { "slug": "small", "size": "0.875rem", "name": "Small" },
        { "slug": "large", "size": "1.5rem", "name": "Large" }
      ]
    }
  }
}
```

When a client needs something the default blocks don't cover, a custom block is registered in PHP and can be as small as a single function.

## When to reach for this

Marketing sites, blogs, and small business sites where the client wants to edit the site themselves after launch, and where the plugin ecosystem (forms, SEO, caching) already covers most of what they ask for.

## When it's the wrong fit

A site that is mostly custom application logic with little content. You would usually lose time making it fit WordPress's content model.

> **Under the hood:** Block themes store their layout as structured HTML with block comments (`<!-- wp:heading -->`), not PHP template tags. WordPress's own PHP renders those blocks at request time, but the stored format stays close to plain markup, so that the visual editor can read it back.
