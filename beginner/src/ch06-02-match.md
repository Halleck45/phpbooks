# The `match` Expression

You saw `match` in [Control Flow](ch03-05-control-flow.md) as `match(true)`, testing one condition after another against an HTTP status code. **More often, you use `match` to compare one value against a small, known set of possibilities**, such as the cases of an enum.

## Matching directly on an enum case

```php
<?php
declare(strict_types=1);

enum Status: string
{
    case Pending = 'pending';
    case Shipped = 'shipped';
    case Cancelled = 'cancelled';
}

function nextAction(Status $status): string
{
    return match ($status) {
        Status::Pending => 'Pack the order',
        Status::Shipped => 'Notify the customer',
        Status::Cancelled => 'Issue a refund',
    };
}

echo nextAction(Status::Pending); // Pack the order
```

`match ($status)` compares the value in the parentheses with each arm using strict `===` comparison, and returns whatever stands right of the arrow on the first arm that fits. You can read the function as a table, with one row per case and one answer per row.

<img src="images/ch06-match-table.png" alt="The value Status::Pending arriving at a two-column lookup table, where the row for Pending is highlighted and its answer, Pack the order, comes out on the right" width="560">

Notice the `return` in front of `match`. **`match` is an expression: it produces a value** you can return or assign, where `switch` and `if` only run code.

## Multiple conditions per arm

An arm can list several values, separated by commas, and any one of them is enough:

```php
<?php
declare(strict_types=1);

function isFinal(Status $status): bool
{
    return match ($status) {
        Status::Shipped, Status::Cancelled => true,
        Status::Pending => false,
    };
}

var_dump(isFinal(Status::Shipped));   // true
var_dump(isFinal(Status::Cancelled)); // true
var_dump(isFinal(Status::Pending));   // false
```

`Status::Shipped, Status::Cancelled => true` reads as "either of these, same answer".

## Every case must be handled

**If no arm fits the value and there is no `default` arm, PHP throws an error.** Suppose the shop starts accepting returns:

```php
<?php
declare(strict_types=1);

enum Status: string
{
    case Pending = 'pending';
    case Shipped = 'shipped';
    case Cancelled = 'cancelled';
    case Returned = 'returned'; // added later
}

function nextAction(Status $status): string
{
    return match ($status) {
        Status::Pending => 'Pack the order',
        Status::Shipped => 'Notify the customer',
        Status::Cancelled => 'Issue a refund',
        // forgot to add a Returned arm
    };
}

nextAction(Status::Returned); // UnhandledMatchError: Unhandled match case Status::Returned
```

You added a case to the enum and forgot the `match`. The first time you call `nextAction()` with a returned order, PHP throws an `UnhandledMatchError` that points at the `match`.

<img src="images/ch06-unhandled-case.png" alt="A new case named Returned arriving at a match table that only has rows for Pending, Shipped and Cancelled, finding no row for itself, with an UnhandledMatchError raised" width="560">

This helps you: PHP shows you the place you need to update. With a `switch` and no matching branch, PHP would continue without doing anything. With an `if` chain, it would run the `else` for a value you had not planned for.

Try it: add a `Status::Returned => 'Restock the item'` arm and run the file again.

When you want the same answer for all the other cases, add a `default` arm, as in a `switch`. You then lose this error when you add a case.
