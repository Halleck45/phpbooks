# Shipping Without a Framework: Standalone Components

You don't need Laravel for a one-off import script, or Symfony for a cron job that pings three APIs and writes a report. **For small jobs like these, install one library with `composer require` and write a short script around it.**

<img src="images/ch02-single-tool.png" alt="A workshop where a large machine sits under a dust sheet. A small elephant takes one wrench off a pegboard of hand tools and hands it to a person at a small workbench where a single part waits" width="560">

You can use every package in this chapter without a framework and with little configuration. Several of them are also used inside the frameworks covered later in this book.

- [Command-Line Tools: Symfony/Console](ch02-01-symfony-console-standalone.md)
- [Talking to Other APIs: Guzzle](ch02-02-guzzle-http-client.md)
- [Templating Without a Framework: League/Plates](ch02-03-league-plates-standalone.md)
- [Logging: Monolog](ch02-04-monolog-standalone.md)
- [Validating Input: Respect/Validation](ch02-05-respect-validation.md)
- [File Storage Without a Framework: League/Flysystem](ch02-06-league-flysystem-standalone.md)
