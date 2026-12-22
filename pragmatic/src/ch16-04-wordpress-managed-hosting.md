# WordPress: Managed Hosting (Kinsta, WP Engine $)

Managed WordPress hosting, from providers like Kinsta and WP Engine, includes services specific to WordPress: object and page caching tuned to its query patterns, one-click staging, core and plugin updates on a schedule you control, and malware scanning aimed at known plugin vulnerabilities.

```bash
# a typical managed-host workflow: staging, then push to production
wp @staging plugin update --all
wp @staging cache flush
# after review in the staging environment
wp @production deploy
```

**You will benefit most during an incident**, because managed hosts include automatic backups with one-click restore, and support staff who know WordPress.

## Pricing

Kinsta and WP Engine are paid, tiered by traffic and site count, with no free tier. The cost sits well above generic shared hosting and well below an in-house team doing the same reliability and performance work by hand.

## When to reach for this

Any WordPress site where downtime or a slow page costs money, and where nobody in-house wants to handle server tuning and security monitoring.

## When it's the wrong fit

A low-stakes personal blog or an internal tool. Cheaper generic hosting is enough.

> **Under the hood:** Much of what these hosts sell is object caching: the results of expensive WordPress queries kept in memory, through Redis or Memcached, so a popular page does not re-run the same queries for every visitor. [TYPO3's caching framework](ch15-02-typo3-caching-framework.md) does something similar.
