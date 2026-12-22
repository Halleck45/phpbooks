# Frameworks and the Tooling Around Them

## Frameworks

In [Chapter 21](ch21-00-final-project-web-app.md), you wrote a router, controllers and views yourself. **With a framework, you get these already written**, along with many other features and packages.

The two best-known PHP frameworks are Laravel and Symfony.

**Laravel includes most of what you need for a web application**: an ORM (Eloquent), a templating engine (Blade), a command line tool (Artisan), queues, authentication, and more, all designed to work together.

**Symfony is a set of components** (routing, dependency injection, HTTP requests and responses) that you can use together or separately. Several other projects, including Laravel, use some of them.

Smaller frameworks such as Slim and Mezzio exist for the cases where a full framework is more than a project needs, an API with no views, say. Choose one according to your project and what your team knows. If you open a Laravel controller or a Symfony route, you will recognize what you wrote in Chapter 21.

## Tooling

[Appendix D](appendix-04-useful-development-tools.md) covered the tools you run while writing PHP: Composer, PHPUnit, static analysis, a debugger. **You will also need tools to check your code automatically and put it in production.**

Continuous integration (GitHub Actions, GitLab CI) runs your test suite, PHPStan and your style checker each time you push your code. With containers (Docker), you use the same version of PHP and its extensions on your laptop, in CI and in production. With deployment tools (Deployer, or services like Laravel Forge and Platform.sh), you put new code on the server with one command.

Two more tools are useful in larger projects. **With Rector, you change code automatically**, for example to upgrade all your files to a newer version of PHP (see [Appendix E](appendix-05-php-versions.md)). **With Infection, you check your tests**: it adds small bugs to your code, and tells you whether your tests from [Chapter 12](ch12-00-testing.md) fail as they should.
