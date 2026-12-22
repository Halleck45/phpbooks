# Print Debugging with `var_dump()` and `print_r()`

`echo $count` prints `5`. Is `$count` the number five, or the text `"5"`? You cannot tell from the output of `echo`, and the difference can cause a bug.

You met `var_dump()` briefly in [Chapter 3](ch03-02-data-types.md): it shows a value's type along with the value itself. `var_dump($count)` prints `int(5)` or `string(1) "5"`. **Use it when you debug, because the cause is often a value with the wrong *type*.**

<img src="images/ch13-echo-vs-var-dump.png" alt="The same two values, the integer 5 and the text 5, printed by echo look identical, while var_dump shows int(5) and string(1) 5 and makes the difference visible" width="560">

## `var_dump()` on structured data

You can also give `var_dump()` an array or an object, and it shows everything inside:

```php
<?php

$user = [
    'name' => 'Alice',
    'age' => '32',
    'active' => true,
    'roles' => ['admin', 'editor'],
];

var_dump($user);
```

```console
array(4) {
  ["name"]=>
  string(5) "Alice"
  ["age"]=>
  string(2) "32"
  ["active"]=>
  bool(true)
  ["roles"]=>
  array(2) {
    [0]=>
    string(5) "admin"
    [1]=>
    string(6) "editor"
  }
}
```

Look at `"age"`: it is `string(2) "32"`, not `int(32)`. If this array came from a form (the kind of data [Chapter 10](ch10-01-forms-and-superglobals.md) reads out of `$_POST`), that is expected, because everything in `$_POST` arrives as text. If you then compare `$user['age'] === 32`, the result is `false`, and **with `var_dump()` you see why immediately.**

Try it: change `'32'` to `32` in the array and run the script again. The `"age"` line becomes `int(32)`.

`var_dump($name, $age, $roles)` shows all three.

## `print_r()`: easier to read, less precise

`print_r()` shows the same structure without the types, in a format that is much easier to scan when the array is large:

```php
<?php

print_r($user);
```

```console
Array
(
    [name] => Alice
    [age] => 32
    [active] => 1
    [roles] => Array
        (
            [0] => admin
            [1] => editor
        )

)
```

`true` is shown as `1`, and you cannot tell whether `32` is a number or text. **Use `print_r()` to see the contents of a large array quickly, and `var_dump()` when you need the types.**

If you pass `true` as a second argument, `print_r()` *returns* the text instead of printing it, so you can write it to a log:

```php
<?php

$snapshot = print_r($user, true);
error_log("user state: {$snapshot}");
```

A third function, `var_export()`, prints the value as PHP code. You can paste the result of `var_export($user)` into a script, for example to use it in a test.

## The limits of printing things

**With all three functions, you have to guess where the problem is before you add the call.** Each time you want to look somewhere else, you edit the file and run the program again.

That works for a small script. It takes much longer when a bug depends on several function calls, only appears on the fifth turn of a loop, or is inside a library. In those cases, use Xdebug to pause the script and look at all the variables.
