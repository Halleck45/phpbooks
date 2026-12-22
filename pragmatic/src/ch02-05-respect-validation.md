# Validating Input: Respect/Validation

You have to validate the data you receive from a form, an API payload or a CSV upload. **With Respect/Validation, you describe what is valid with chainable rules**, and you don't need a framework.

```bash
composer require respect/validation
```

```php
<?php
require 'vendor/autoload.php';

use Respect\Validation\Validator as v;

$validator = v::key('email', v::email())
    ->key('age', v::intVal()->between(18, 120))
    ->key('username', v::alnum()->length(3, 20));

try {
    $validator->assert([
        'email' => 'ada@example.com',
        'age' => 34,
        'username' => 'ada_l',
    ]);
    echo "Valid.\n";
} catch (\Respect\Validation\Exceptions\NestedValidationException $e) {
    foreach ($e->getMessages() as $message) {
        echo "- {$message}\n";
    }
}
```

You can combine rules. `v::stringType()->notEmpty()->length(1, 255)` or `v::arrayType()->each(v::stringType())` cover many common cases without a custom rule.

## When to reach for this

A script or a small service that accepts outside input: a CSV import, a webhook receiver, a lightweight API. You don't need a whole framework just for validation.

## When it's the wrong fit

Once you are inside Laravel or Symfony. `$request->validate()` and the Symfony Validator component already work with their framework's forms and error display, so use them there.

> **Under the hood:** Validation libraries use PHP's type system more than they used to. Behind the fluent `v::intVal()` calls, recent versions use PHP's own union types and enums to describe what is valid.
