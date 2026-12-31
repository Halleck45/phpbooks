# Architecture and the Development Process

## Architecture

**Architecture is the way you organize the code of a whole project**: which classes you write, where you put them, and which ones can use which others. With the Strategy pattern in [Chapter 17](ch17-04-oop-design-patterns.md), you did this for a few classes.

Here are some terms you will hear.

In a **layered architecture**, you separate the code into layers (presentation, domain logic, persistence), with rules about which layer can use which. You did something similar with the router, controllers and views of [Chapter 21](ch21-02-mvc-structure.md).

With **Domain-Driven Design**, or DDD, you name classes and methods with the words that the business uses.

In a **hexagonal architecture**, also called ports and adapters, you write the main logic without any reference to the database or the framework, so that you can test it without them.

You will also hear about **monoliths and microservices**. A monolith is one application with all the code. With microservices, you split it into several applications that communicate over a network. This helps when many teams need to work independently, but the communication brings new problems, so start with a monolith.

You do not need any of these in a small project. Look them up when your code becomes hard to change.

## The software development lifecycle

**Teams also have common practices to go from an idea to a change in production.**

You propose each change on a Git branch, and a colleague reviews it before you merge it. You give each release a version number, as in [Chapter 16](ch16-02-publishing-to-packagist.md). You run the application in several environments (your machine, a test server, production), with the same code and different environment variables, as in [Chapter 14](ch14-05-working-with-environment-variables.md). You write down what to do in an issue tracker, and what has changed in a changelog.

In PHP, you can edit a file and reload the page, so it is easy to work without any of this at first. Start with branches and code review as soon as a second person joins your project.
