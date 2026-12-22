# Introduction

When someone opens a web page (a shop, a blog, an online encyclopedia), a small program often starts on a server, builds the page in a few milliseconds, sends it back, and stops. Many of those programs are written in PHP.

**Start, work, stop**: PHP works this way for every page on the web, and it helps to understand it before anything else.

Picture a waiter with no memory at all. Each time a customer walks in, the waiter takes the order, prepares it, brings it, and immediately forgets the whole thing. The next customer gets exactly the same fresh start. Nothing is left from the previous order.

<img src="images/ch00-request-cycle.png" alt="The life of a PHP request: a visitor asks for a page, PHP wakes up, does the work, sends the answer, and forgets everything" width="560">

A PHP page works the same way. **On every visit, PHP starts the program from scratch, runs it top to bottom, and throws everything away.** It sounds wasteful, but it has two advantages: a bug usually affects one visit and not the whole server, and when you need more capacity, you add more waiters.

You can also use PHP to write **small tools you run from a terminal**, without a browser or a web server: renaming a thousand files, reading a spreadsheet export, sending a batch of emails, cleaning up a folder.

This book starts in the terminal, because you type a command and see the answer on the next line. **You can try something, see the result at once, and correct it.** The web, with its requests, pages, and forms, comes later, once you are familiar with the language.

You need one skill to begin: **opening a terminal and typing a command**. If you can `cd` into a folder and run a program, you have everything required.

You do not need to have programmed before. If you have never written a line of code, the early chapters explain every idea from the beginning. If you already know another language, you will recognize variables, loops and functions and can move faster. Watch for the places where PHP does a familiar thing in its own way.

When you learn to ride a bike, you ride a few meters before anyone explains the physics of balance. This book follows the same order: you write a program first, and read the explanations afterwards.

<img src="images/ch00-roadmap.png" alt="The road through the book: a first program, a small game, the fundamentals, a command line tool, then a web application" width="620">

1. **A first program.** Install PHP and make it print a sentence.
2. **A small game.** A number-guessing game in thirty lines, built before you know what most of the words mean.
3. **The fundamentals.** Each piece of that game (variables, types, decisions, loops, functions), explained now that you have seen it work.
4. **A real tool.** A command line program that reads files and handles errors.
5. **A web application.** A small site built without a framework, so that you see every step.

Each project is bigger than the last, and each one only uses what you have already seen.

There are two ways to read this book.

**If PHP is your first language**, read in order, because each chapter uses what you learned in the ones before it.

**If you already program** and just need to know how PHP does things (how its types behave, how its objects differ from its arrays, what its modern syntax looks like), treat the book as a reference and jump to the chapter you need. Chapters stand on their own as much as they can, and link back to earlier material whenever they rely on it.

Before you start, **install PHP**. [Chapter 1](ch01-00-getting-started.md) shows how, and it takes a few minutes. Then keep a terminal open next to this book and run every example as you meet it.

You will learn much faster by typing the code than by only reading it.
