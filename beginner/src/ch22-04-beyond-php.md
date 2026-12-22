# Beyond PHP: Other Languages, Other Technologies, and the Engine Itself

## Talking to other languages

Large systems often use several languages. **Programs written in different languages usually communicate through an API**, over HTTP or gRPC. For example, you can call a service written in Go or Rust from PHP, with an HTTP request.

There are two other ways. With FFI (Foreign Function Interface, since PHP 7.4), you call the functions of a C library from PHP. With `proc_open()`, from [Chapter 18](ch18-02-queues-and-processes.md), you run a program written in any language and read what it prints.

## Talking to other technologies

In [Chapter 10](ch10-03-talking-to-a-database.md), you used SQLite because it does not need a server. **At work, you will probably use MySQL, MariaDB or PostgreSQL**, with the same PDO classes and a different DSN. Each has small differences in its SQL.

For the queues of [Chapter 18](ch18-02-queues-and-processes.md), you can use RabbitMQ or Amazon SQS. When a `LIKE '%...%'` query is not good enough for your search page, use a search engine such as Elasticsearch or Meilisearch. You can also pay a cloud provider to run databases, queues, and file storage such as S3 for you.

## PHP extensions

The PDO drivers and Xdebug you have already used are PHP extensions: code written in C against the Zend Engine's own API, and installed through PECL. Zephir is a higher-level language that compiles down to a real extension, for teams who want that level of performance without writing raw C by hand.

**You will probably never need to write an extension.** Consider it only if you have measured that some PHP code is too slow and you cannot make it faster in PHP.
