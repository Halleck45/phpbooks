# How This Book Works

**Most chapters start from a request a client or a product manager could make**, such as "add a login screen", "we need a blog" or "make search feel instant". Open the chapter that matches yours and skip the rest.

<img src="images/ch00-menu.png" alt="A person at a café table reads a menu whose lines are icons instead of words: a padlock, a shopping cart, a magnifying glass, an envelope. A small elephant in a waiter's apron waits with a notepad. The person's finger rests on the padlock line" width="560">

## The shape of a chapter

A feature chapter opens with a short page that lays out the decision: what the feature really involves, and the two to four ecosystems that can ship it well. Then each ecosystem gets a page of its own, with the same three parts:

- What the tool or platform does for you, in a paragraph.
- A minimal, working example: the command you would run or the code you would write.
- When to reach for this option, and when it is the wrong fit.

Ecosystems come roughly in order, from "fastest to a working demo" to "best fit for something that needs to last." The right pick depends on your client's budget, on the stack your team already runs, and on how long the project has to last after you ship it.

## The `$` marker

Most of this book is free, open-source software. A few names carry a **`$`** in their title: paid products or software-as-a-service, not open source. I included them because they are often the fastest or the most reliable way to ship a specific feature; nobody paid to be in this book. Every `$` option sits next to at least one open-source alternative in the same chapter, so you can compare the subscription with the time you would spend.

## "Under the hood" boxes

Most ecosystem pages end with a short aside like this one:

> **Under the hood:** A one- or two-paragraph note on the language feature or engine behavior that makes the convenience above possible. Always optional. Always skippable.

[Appendix C](appendix-03-under-the-hood-index.md) lists all of them by chapter, if you want to come back to them later.

## If you get stuck on vocabulary

[Appendix B](appendix-02-glossary.md) defines the recurring ecosystem terms (ORM, service container, hook, bundle, resource) by what they do for you. Look there when you don't recognize a term.

Start with [Choosing Your Stack in Five Minutes](ch01-00-choosing-your-stack.md), which helps you decide what kind of project you are building.
