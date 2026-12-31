# Debugging PHP

Sooner or later, one of your programs will run without a single error and still give the wrong answer. For example, a total is off by one, or a page greets the wrong person. You often do not see the mistake by reading the code again, because you read what you meant to write. **Debugging is finding out what the program really does, step by step.**

There are two ways to look inside a running program.

<img src="images/ch13-two-ways.png" alt="Two ways to debug: on the left, a flashlight lights one spot in a dark corridor of code; on the right, a pause button freezes the program mid-run so every variable can be read" width="600">

The first is **print debugging**. You add a line in the middle of your code that shows you a value, run the program again, and read the output. In PHP, you do this with `var_dump()` and `print_r()`.

The second is **step debugging**. You pause the program at a line, look at the value of every variable, and move forward one line at a time. For this, you need to install a tool called **Xdebug**.

You still need the error handling from [Chapter 9](ch09-00-error-handling.md): an exception tells you that something went wrong, and you then debug to find out why. You can practice both in the command line tool of [Chapter 14](ch14-00-a-cli-project.md).
