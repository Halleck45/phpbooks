# To Throw or Not to Throw

For each function you write, you have to decide when it should throw, when it should return `null`, `false` or an empty array, and when to let the program stop. PHP cannot decide this for you. Here is how I choose.

## Return `null` when "not found" is normal

The most common mistake I see is throwing an exception for a normal situation. For example, looking up a user by an ID that does not exist happens all the time:

```php,norun
<?php

declare(strict_types=1);

function findUserById(array $users, int $id): ?array
{
    foreach ($users as $user) {
        if ($user['id'] === $id) {
            return $user;
        }
    }

    return null; // not found, a completely normal outcome, not an error
}

$user = findUserById($users, 42);

if ($user === null) {
    echo "No such user.\n";
} else {
    echo "Found: {$user['name']}\n";
}
```

**When you return `null`, the caller decides what to do**: show a 404 page, create a default user, or ask again. The `?array` return type shows in the signature that the function can return `null`. If you threw a `UserNotFoundException`, every caller would need a `try` for a normal situation.

## Throw when the caller breaks a precondition

A precondition is something the caller must guarantee before calling a function. If it is not met and you have no reasonable default, throw an exception, as with the negative age and `InvalidAgeException` in the previous section. Here is another example:

```php
<?php

declare(strict_types=1);

function withdraw(float $balance, float $amount): float
{
    if ($amount > $balance) {
        throw new \RuntimeException(
            "Cannot withdraw {$amount}: balance is only {$balance}."
        );
    }

    return $balance - $amount;
}
```

If `withdraw()` returned `0` or withdrew less than requested, nobody would notice the mistake, as in the `catch (\Error $e)` example two sections back. With the exception, the caller has to handle it.

## Let the program stop when it is a bug

If your own code calls a function with the wrong type, or uses a `match` with a value that should be impossible, let the program stop, and fix the bug:

```php
<?php

declare(strict_types=1);

enum Status
{
    case Draft;
    case Published;
    case Archived;
}

function statusLabel(Status $status): string
{
    return match ($status) {
        Status::Draft => 'Draft',
        Status::Published => 'Published',
        Status::Archived => 'Archived',
    };
}
```

**A `match` with no `default` arm throws `UnhandledMatchError` when nothing fits**, and `UnhandledMatchError` is an `Error`, not an `Exception`. Every case is covered today, so you will only see this error if someone adds a fourth `Status` later and forgets this function. Try it: add `case Deleted;` to the enum and call `statusLabel(Status::Deleted)`. The stack trace shows you the `match` to fix. Do not wrap it in a `try` "just in case", because you would hide that information.

## How to choose

When you are not sure which of the three to use, ask these questions in order.

<img src="images/ch09-three-roads.png" alt="A signpost with three arms at a fork in the road: a normal outcome leads to return null, a broken precondition leads to throw, and a bug leads to let it crash" width="560">

1. **Is "not found" or "empty" a normal, expected outcome here?** Return `null`, `false` or an empty array, and give the function a return type that shows the possibility (`?array`, not `array`).
2. **Did the caller break a precondition, with no sensible default to fall back to?** Throw a specific exception: a built-in one if it fits (`InvalidArgumentException`, `RuntimeException`), a small custom class if the caller needs structured context back, as with `InvalidAgeException`.
3. **Is this impossible unless the code itself is wrong?** Let PHP throw its `Error`, or use `assert()` during development. You will find the bug faster than if you catch it.

Some cases are between "expected" and "broken precondition", and two good developers may choose differently. You will have to choose several times in the command line tool of [Chapter 14](ch14-00-a-cli-project.md).
