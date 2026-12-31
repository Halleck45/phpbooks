# Talking to a Database with PDO

Sign the guestbook, reload the page, and your message is gone. For each request, PHP runs the script from the top and throws everything away once the response is sent, variables included. **To keep a message for the next requests, you store it somewhere PHP can read it back later: a database.** ([Chapter 18](ch18-01-request-model.md) explains this request model in detail.)

<img src="images/ch00-request-cycle.png" alt="The life of a PHP request: a visitor asks for a page, PHP wakes up, does the work, sends the answer, and forgets everything" width="560">

## PDO and SQLite

PHP has several extensions for databases. **Start with PDO, the PHP Data Objects extension**: you use the same classes and methods with MySQL, PostgreSQL, or, as here, SQLite. SQLite stores a whole database in one ordinary file, so you do not have to install or configure a server.

Open a connection near the top of `guestbook.php`:

```php
<?php

$pdo = new PDO('sqlite:' . __DIR__ . '/guestbook.db');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$pdo->exec('
    CREATE TABLE IF NOT EXISTS entries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL
    )
');
```

The string `'sqlite:' . __DIR__ . '/guestbook.db'` is a DSN, a data source name: which driver to use, and where the database lives. The file is created the first time this runs, if it does not exist yet. `CREATE TABLE IF NOT EXISTS` does nothing once the table is there, so you can run it on every request.

**With `PDO::ATTR_ERRMODE` set to `PDO::ERRMODE_EXCEPTION`, PDO throws a `PDOException` when a query fails**, and you can catch it as in [Chapter 9](ch09-00-error-handling.md). This has been the default since PHP 8.0. In older versions, PDO returned `false` without any message.

## The wrong way to build a query

Here is a version you must not write:

```php,norun
// Don't do this.
$pdo->exec("INSERT INTO entries (name, message, created_at) VALUES ('$name', '$message', '" . date('c') . "')");
```

If `$message` contains a single quote followed by SQL of the attacker's choosing, that quote closes the string early and the rest becomes part of what actually runs. **That is SQL injection**. It is similar to the XSS of the previous section, but the attacker targets your database. Never build a query by adding text from a user to a string.

## Prepared statements

Use a **prepared statement** instead. You write the query with placeholders where the values will go, and you give the values separately. **A value is never read as part of the query's syntax**, so an attacker cannot change the query:

<img src="images/ch10-prepared-statement.png" alt="A prepared statement in two steps: first the query skeleton with empty :name and :message slots is handed to the database, then the values arrive separately in sealed envelopes and are dropped into the slots without ever being read as SQL" width="600">

```php,norun
if ($submitted && !$errors) {
    $statement = $pdo->prepare(
        'INSERT INTO entries (name, message, created_at) VALUES (:name, :message, :created_at)'
    );
    $statement->execute([
        'name' => $name,
        'message' => $message,
        'created_at' => date('c'),
    ]);
}
```

`:name`, `:message`, and `:created_at` are named placeholders. `prepare()` takes the query; `execute()` runs it with one set of values, given as an associative array with one key per placeholder.

## Listing the entries

To read the entries back, you can use `prepare()` and `execute()` too. For a query without any values, `query()` is simpler:

```php
$entries = $pdo->query('SELECT name, message, created_at FROM entries ORDER BY id DESC')
    ->fetchAll(PDO::FETCH_ASSOC);
```

`fetchAll(PDO::FETCH_ASSOC)` returns every row as an associative array keyed by column name, in one array: a list of records, as in [Chapter 8](ch08-03-associative-arrays.md). Loop over it in the HTML, and escape each value:

```php
<h2>Previous entries</h2>
<ul>
    <?php foreach ($entries as $entry) { ?>
        <li>
            <strong><?= htmlspecialchars($entry['name']) ?></strong>:
            <?= htmlspecialchars($entry['message']) ?>
            <em>(<?= htmlspecialchars($entry['created_at']) ?>)</em>
        </li>
    <?php } ?>
</ul>
```

You still need to escape these values, because a visitor typed them before you stored them. **Use a prepared statement to store a value safely, and `htmlspecialchars()` to display it safely**: one does not replace the other.

## Checking the result

Reload the guestbook, sign it a few times, then stop `php -S` and start it again. The entries are still there, because they are stored in `guestbook.db`, on disk. You now have a small web application that reads input from superglobals, validates it, stores it with prepared statements, and escapes it when it is displayed. In the final project, you will do the same with more pages, controller classes, and separate view files.
