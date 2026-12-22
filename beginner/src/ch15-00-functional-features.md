# Functional Features: Closures and Generators

To sort a list of prices, keep only the ones above twenty, or add tax to each, you only need to write one line of logic: how to compare two prices, for example. **In PHP, you can write that line as a small function and pass it to another function.** There are two ways to write it. You saw the first one in [Chapter 3](ch03-03-how-functions-work.md): the closure, a function without a name, which can use variables from the code around it if you list them. The second, the arrow function, is shorter, and you do not have to list the variables.

The chapter then covers generators. Sometimes a list is too big to keep in memory, or you only need the first few items. **A generator is a function that gives its results one at a time, and pauses between them.**

You will use one in `phpgrep`, from [Chapter 14](ch14-00-a-cli-project.md), which reads the whole file and collects every matching line before it prints anything. With a generator, it prints each match as soon as it finds it.

At the end of the chapter, you compare the time and memory used by a plain loop, a generator, and array functions for the same task.
