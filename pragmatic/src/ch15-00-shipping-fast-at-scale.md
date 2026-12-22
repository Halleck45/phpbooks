# Shipping It Fast, At Scale

Most features in this book run well enough on PHP's default setup, where each request starts from nothing. **Read this chapter when traffic has grown or a page is slow, and you have measurements that show it.**

<img src="images/ch15-bottleneck.png" alt="A run of wide pipes with one short narrow section where droplets queue up. A small elephant with a stopwatch points at the narrow section while a person is about to tighten a valve on a wide part of the pipe" width="560">

Start with the fourth page, on profiling, to find out which of the other three you need.

- [FrankenPHP and Laravel Octane: Worker Mode Performance](ch15-01-frankenphp-laravel-octane.md): keep the application booted in memory between requests instead of rebuilding it every time.
- [TYPO3: The Built-In Caching Framework](ch15-02-typo3-caching-framework.md): a layered cache with targeted invalidation, built into a large content platform.
- [Nextcloud: Scaling a Self-Hosted Platform](ch15-03-nextcloud-scaling.md): what changes when a self-hosted PHP application grows from a team to an organization.
- [Blackfire ($): Finding the Bottleneck](ch15-04-blackfire-profiling.md): measure where the time goes before you fix anything.
