# `match` Pattern Syntax

Chapter 6 introduced `match` with enums. This section covers three more details, which you will need when a `match` has more than two or three arms.

## Multiple conditions per arm

You can write several values in one arm, separated by commas. PHP chooses the arm if any one of them is equal to the value:

```php
<?php

$dayNumber = 6;

$dayType = match ($dayNumber) {
    1, 2, 3, 4, 5 => 'Weekday',
    6, 7 => 'Weekend',
    default => 'Invalid',
};

echo $dayType; // Weekend
```

**Read the comma as "or".** `1, 2, 3, 4, 5 =>` means "if the value is 1, or 2, or 3, or 4, or 5".

## Order matters: first match wins

PHP checks the arms from top to bottom and stops at the first one that fits. This matters with `match (true)`, from [Chapter 3](ch03-05-control-flow.md), because several conditions can be true at the same time:

```php
<?php

$score = 85;

$grade = match (true) {
    $score >= 90 => 'A',
    $score >= 80 => 'B',
    $score >= 70 => 'C',
    default => 'F',
};

echo $grade; // B
```

<img src="images/ch19-first-match-wins.png" alt="Three sieves stacked from finest to coarsest, labeled 90 or more, 80 or more, 70 or more; a ball marked 85 falls through the first and is caught by the second, which is marked B" width="520">

If you move `$score >= 70` to the top, 85 and 95 both give `C`, and PHP does not warn you. Try it: change the order of the arms and run the file again.

> [!TIP]
> **When arms can overlap, put the most restrictive condition first**, like sieves stacked from finest to coarsest.

## Expressions in arms

**On the right of the arrow, you can write any expression, and PHP only runs it when it chooses that arm.** You can call a function or create an object, for example:

```php
<?php

enum LogLevel
{
    case Info;
    case Warning;
    case Error;
}

function formatMessage(string $level, string $text): string
{
    return "[" . strtoupper($level) . "] {$text}";
}

$level = LogLevel::Warning;

$output = match ($level) {
    LogLevel::Info => formatMessage('info', 'Request completed'),
    LogLevel::Warning => formatMessage('warning', 'Disk usage above 80%'),
    LogLevel::Error => (new RuntimeException('Disk full'))->getMessage(),
};

echo $output; // [WARNING] Disk usage above 80%
```

The last arm creates an exception and calls a method on it. The parentheses around `new RuntimeException(...)` are required before PHP 8.4.
