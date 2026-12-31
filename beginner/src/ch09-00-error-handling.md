# Error Handling

A file is missing, a network call times out, or someone passes a string to a function that expects a number. **This chapter explains what PHP does when something goes wrong, and how you can react to it in your code.**

In older versions of PHP, a function often printed a warning or returned `false`, and the script continued with incomplete data. Since PHP 7 and 8, PHP reports many more problems with an object that you can catch and inspect. There are two kinds.

<img src="images/ch09-two-families.png" alt="Two kinds of trouble side by side: a broken gear labeled Error, meaning the code is wrong and must be fixed, and a fork in the road labeled Exception, meaning someone has a decision to make" width="560">

In the first kind, **your code has a bug**: you called a method on `null`, passed the wrong type, or divided by zero. PHP throws an `Error`, and you fix the code. In the second kind, **your code has to make a decision**: a config file is not there, an age is negative, an API refused the request. PHP, or your own code, throws an exception, and the code that called the function decides what to do next.

[Fatal errors and `Error`](ch09-01-fatal-errors.md) covers the first kind, and why you should mostly leave it alone. [Exceptions](ch09-02-exceptions.md) covers the second: `try`, `catch`, `finally`, throwing your own, and the built-in classes. [To Throw or Not to Throw](ch09-03-to-throw-or-not-to-throw.md) helps you choose when to throw, when to return `null`, and when to let the program stop.

You will use what you learn here in the command line tool of [Chapter 14](ch14-00-a-cli-project.md).
