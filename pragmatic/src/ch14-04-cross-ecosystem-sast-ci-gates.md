# Cross-Ecosystem: SAST, Dependency Scanning, and CI Gates

This page covers the checks that work with any stack, and how to run them in CI so that **you cannot merge a change when one of them fails.**

**Static analysis as lightweight SAST**: PHPStan and Psalm, already covered per framework, also give you some static application security testing (SAST). Psalm's taint analysis can find SQL built from unsanitized input, and both report a variable used before it is set.

**GitHub CodeQL** goes deeper. It traces how untrusted input flows through the code toward a dangerous sink, a raw SQL query, an `eval()`, an unescaped output, instead of checking types.

```yaml
# .github/workflows/codeql.yml
- uses: github/codeql-action/init@v3
  with:
    languages: php
- uses: github/codeql-action/analyze@v3
```

**Dependabot** watches your `composer.lock` and opens a pull request when a dependency has a known vulnerability with a fix available.

```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: "composer"
    directory: "/"
    schedule: { interval: "weekly" }
```

**Snyk ($)** is a paid product with similar features, plus a dashboard, license compliance checks, and coverage beyond Composer dependencies. It has a free tier.

## Wiring it into CI

Run these checks on every pull request:

```yaml
# .github/workflows/ci.yml
jobs:
  quality:
    steps:
      - run: composer audit
      - run: vendor/bin/phpstan analyse
      - run: vendor/bin/pest # or php bin/phpunit
```

Make this job a required check in your repository settings, so that nobody can merge a pull request when a step fails.

> **Under the hood:** CodeQL models data flow. It follows a value from where it enters the program (a `$_GET` parameter, a form field) to where it is used, which takes longer than type checking.
