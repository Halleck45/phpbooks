# Templating Without a Framework: League/Plates

When a script has to produce HTML, `echo` statements mixed into the logic quickly become hard to read. **With Plates, you write templates in plain PHP**, with layouts, sections, and an escaping helper, and you can use it from any script.

```bash
composer require league/plates
```

```php
<?php
require 'vendor/autoload.php';

use League\Plates\Engine;

$templates = new Engine(__DIR__ . '/templates');

echo $templates->render('profile', ['name' => 'Ada']);
```

```php
<?php // templates/layout.php ?>
<!doctype html>
<html>
<head><title><?= $this->e($title ?? 'My Site') ?></title></head>
<body>
    <?= $this->section('content') ?>
</body>
</html>
```

```php
<?php // templates/profile.php ?>
<?php $this->layout('layout', ['title' => 'Profile']) ?>

<?php $this->start('content') ?>
    <h1>Hello, <?= $this->e($name) ?></h1>
<?php $this->stop() ?>
```

`$this->e()` escapes output. Twig and Blade escape by default, but with Plates you have to call it yourself for every value.

## When to reach for this

A small internal tool, a report generator, or a script that renders a handful of HTML pages and doesn't justify a full framework's templating stack.

## When it's the wrong fit

Once a project grows components, includes, and more than a handful of pages. You will then want a framework's own engine (Blade in Laravel, Twig in Symfony), which has features for component reuse that Plates leaves out to stay small.

> **Under the hood:** Plates templates are PHP files, so there is no compile step and no template cache. Blade and Twig compile their own syntax to PHP and cache the result.
