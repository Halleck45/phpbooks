# TYPO3: Multilingual Content Trees

**In TYPO3, a translation is a record connected to its original, inside the same page tree.**

```yaml
# config/sites/main/config.yaml
languages:
  - title: English
    languageId: 0
    locale: en_US.UTF-8
    base: /
  - title: French
    languageId: 1
    locale: fr_FR.UTF-8
    base: /fr/
    fallbackType: strict
```

Editors translate page by page from the backend's language view. It shows which translations are complete, which are outdated because the original changed since, and which are missing:

```bash
./vendor/bin/typo3 language:update
```

With `fallbackType: strict`, an untranslated page does not exist in French, so visitors never get English content on the French site.

## When to reach for this

Large institutional sites with true multilingual content management: editors in each region manage their own language, and different people edit the originals and the translations over several years.

## When it's the wrong fit

A small site that needs a couple of static translated pages. [WPML on WordPress](ch13-02-wordpress-multisite-wpml.md), or a simpler translation plugin, needs far less setup.

> **Under the hood:** TYPO3 stores translated content as separate database records connected by a shared identifier (`l10n_parent`). A page can therefore have three finished translations and two missing ones at the same time.
