# Writing Automated Tests

So far, you have checked every program in this book the same way: you run it and look at the output. That works for a guessing game. In a project with thirty functions, when you change one line, you would have to check all of them again by hand to know whether you broke something.

**An automated test is a check you write once and the computer runs for you.** You describe what a piece of code should do, and you can check it again after every change with one command.

<img src="images/ch12-tireless-checker.png" alt="A programmer surrounded by worried thought bubbles asking what might have broken, next to the PHP elephant calmly ticking the same checklist for the thousandth time" width="600">

It is like the smoke detector in your kitchen: you install it once, and it warns you when there is a problem.

In PHP, you write tests with [PHPUnit](https://phpunit.de/), a Composer package that you install as in [Chapter 7](ch07-01-hello-composer.md).

You will write a first test of about ten lines, then learn how to choose which tests to run and how to organize them. In [Chapter 14](ch14-00-a-cli-project.md), you will build a small project and write tests as you go.
