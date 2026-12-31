# Patterns and Matching

Pull three values out of an array the plain way and you write three lines: `$name = $row[0];`, then `$age = $row[1];`, then `$city = $row[2];`. **With destructuring, you do the same in one line: `[$name, $age, $city] = $row;`.**

This chapter covers destructuring, and comes back to `match`, from [Chapter 6](ch06-02-match.md). With both, you write a pattern, and PHP compares it with a value: the structure of an array for destructuring, a list of possible values for `match`.

You first use destructuring in an assignment and in a `foreach`, then with nested arrays and with keys. The last section adds three details about `match`: several conditions in one arm, the order of the arms, and the expressions you can write in them.
