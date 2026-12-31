# Shipping Tests and Checks

**Whatever stack you choose, set up three automatic checks**: a test suite that catches regressions, a static analyzer that finds type errors before the code runs, and a scan that reports vulnerable dependencies. With them, you find many bugs before your users do.

<img src="images/ch14-gates.png" alt="A conveyor belt carries crates through three archway gates marked with a check mark, a magnifying glass and a padlock, toward an open delivery truck. A small elephant lifts a cracked crate off the belt before the first gate" width="560">

The first three pages each cover one ecosystem. The last two apply to all of them.

- [Laravel: Pest, Larastan, and `composer audit`](ch14-01-laravel-pest-larastan.md): tests, a type checker that knows Laravel, and a vulnerability scan.
- [Symfony: PHPUnit, PHPStan/Psalm, and Rector](ch14-02-symfony-phpunit-phpstan-rector.md): tests, static analysis, and a tool that rewrites your code for the next major version.
- [WordPress: PHPUnit, PHPCS/WPCS, and WPScan](ch14-03-wordpress-phpunit-phpcs-wpscan.md): tests against a real WordPress, a linter that spots unescaped output, and a scanner for known plugin holes.
- [Cross-Ecosystem: SAST, Dependency Scanning, and CI Gates](ch14-04-cross-ecosystem-sast-ci-gates.md): what works with every stack, and how to block a merge when a check fails.
- [Catching It in Production: Sentry and Flare ($)](ch14-05-sentry-flare-error-tracking.md): how to know about the errors your users meet in production.
