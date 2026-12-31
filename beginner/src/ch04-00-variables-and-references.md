# Working with Variables and References

Since the guessing game in [Chapter 2](ch02-00-guessing-game-tutorial.md), you have written assignments such as `$x = $y`. This chapter explains what PHP does when you run one.

Write that line with an array, then with an object, and change the copy each time. **With an array, the original stays put. With an object, the original changes too.** This surprises many people. If you do not know it, you can spend a long time looking for a bug where a function changes your data, or fails to change it.

Arrays behave as if every assignment made you a fresh, independent copy. Objects behave as if every variable holding one were just another name for the same thing. The [first section](ch04-01-copy-on-write.md) looks at how PHP copies arrays, and at the trick it uses to make that cheap. The [second](ch04-02-references.md) covers the `&` that lets you share a variable on purpose, and the way objects are shared whether you ask or not. References are useful in a few situations and make code confusing in the others, so you will also learn when to use them.

The chapter ends with two smaller topics: which variables a function can see, and how PHP frees the memory it no longer needs.
