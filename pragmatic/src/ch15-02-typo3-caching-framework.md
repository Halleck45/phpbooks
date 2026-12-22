# TYPO3: The Built-In Caching Framework

**TYPO3 has separate caches for page output, content elements, database query results and configuration**, each with its own invalidation rules.

```php
# config/system/settings.php
$GLOBALS['TYPO3_CONF_VARS']['SYS']['caching']['cacheConfigurations']['pages'] = [
    'backend' => \TYPO3\CMS\Core\Cache\Backend\Typo3DatabaseBackend::class,
    'options' => ['defaultLifetime' => 86400],
];
```

Editors do not have to clear caches. When content changes, TYPO3 only clears the caches that depend on it. You can do the same from code:

```php
$cacheManager = GeneralUtility::makeInstance(CacheManager::class);
$cacheManager->getCache('pages')->flushByTag('pageId_' . $pageId);
```

With tags, fixing a typo on one page does not force TYPO3 to regenerate all the others.

For high-traffic sites, you can add a reverse proxy cache in front, typically Varnish. An anonymous visitor asking for an unchanged page gets it fully rendered, without PHP running at all.

## When to reach for this

Large TYPO3 sites under load, with thousands of pages and content that changes too often to clear the whole cache each time.

## When it's the wrong fit

A low-traffic site where the default caching is already fast enough.

> **Under the hood:** Tag-based invalidation associates each cached item with one or more tags (a page ID, a content type) at write time. TYPO3 can then flush everything tagged `pageId_42` and keep the rest.
