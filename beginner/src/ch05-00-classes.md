# Using Classes to Structure Related Data

Suppose you have a `$product` array in one file and a `calculateTotal($product)` function in another. The function only works if the array has the keys it expects, and PHP does not check that for you.

You have been grouping related values into arrays since [Chapter 3](ch03-00-common-programming-concepts.md): a cart's items, prices keyed by name. **An associative array has no fixed shape.** You can misspell a key without any error, you cannot see which keys are supposed to exist, and you have to keep the functions that use the data somewhere else.

<img src="images/ch05-array-vs-class.png" alt="On the left, a bag spilling loose sticky notes with key names, one of them misspelled; on the right, a printed form with three fixed fields and a totalPrice tool attached to it" width="600">

**A class gives a piece of data a shape**: named, typed properties that always exist, together with the functions that work on that data, called methods. Compare a pile of sticky notes with a printed form: every copy of the form has the same fields, and the instructions are printed on it.

You have met objects twice already, in passing in [Data Types](ch03-02-data-types.md) and more seriously in [Chapter 4](ch04-00-variables-and-references.md), where you learned that, unlike arrays, objects are not copied when you assign or pass them around. Every variable holding one holds a handle to the same instance. In this chapter, you build your own.

You start with the syntax: the `class` keyword, typed properties, visibility, and `new`, which creates an instance. Then you write the same small program twice, first with arrays and then with a class, and compare them. The chapter ends with methods, `$this`, and a shorter way to write constructors.
