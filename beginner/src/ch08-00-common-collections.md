# Common Collections

In PHP, you can store a shopping list, a phone book, a stack of index cards, or a row from a database in the same type: an array. Many other languages have a different type for each.

You have been using arrays since [Chapter 3](ch03-02-data-types.md), a `$fruits = ["apple", "banana"]` here, a `foreach` there. **You will use arrays in almost every PHP program**, so this chapter explains them in detail.

<img src="images/ch08-one-array-many-hats.png" alt="A single PHP array drawn as a Swiss army knife whose blades are labeled list, dictionary, stack and record: one structure doing the work of many" width="520">

**A PHP array is always an ordered map**: keys, each pointing at a value, kept in the order you added them. Use 0, 1, 2 as keys and it looks like a list. Use words and it looks like a dictionary. It is the same structure in both cases. This explains some behavior that may surprise you, for example why `array_filter()` leaves gaps in the keys.

The chapter also covers strings, because you will often split a string into an array, or join an array of strings. If a string contains an accented name, a currency symbol or an emoji, you also need to know about UTF-8.

[Indexed arrays](ch08-01-indexed-arrays.md) come first. Then come [strings](ch08-02-strings.md), and the difference between bytes and characters. The chapter ends with [associative arrays](ch08-03-associative-arrays.md), where you choose the keys yourself.
