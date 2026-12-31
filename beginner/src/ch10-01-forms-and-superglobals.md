# Accepting Input with HTML Forms and Superglobals

A web page in PHP is an ordinary script. Only its input comes from somewhere else: **before your first line runs, PHP has already unpacked the request into a handful of arrays**, and your code reads them like any other array. They are called superglobals because they are available in every scope, inside functions included, without the `global` keyword.

## A plain HTML form

Start with the form itself. Create `guestbook.php`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Guestbook</title>
    <style>
        body { font-family: sans-serif; max-width: 40em; margin: 2em auto; }
        textarea { width: 100%; }
    </style>
</head>
<body>
    <h1>Guestbook</h1>

    <form method="post">
        <p><label>Name: <input type="text" name="name"></label></p>
        <p><label>Message: <textarea name="message"></textarea></label></p>
        <p><button type="submit">Sign the guestbook</button></p>
    </form>
</body>
</html>
```

Nothing here is PHP yet. It is a `<form>` with `method="post"` and no `action` attribute, so submitting it sends a `POST` request back to this same URL. The other common choice is `method="get"`. **A `GET` request writes its data in the URL** (`?name=Alice`), visible in the address bar and in server logs. Use it for a search box, but not for private data, or for a form that changes data. A `POST` request carries its data in the body of the request, so use it for a guestbook entry.

<img src="images/ch10-get-vs-post.png" alt="Two envelopes side by side: the GET envelope has the data written on the outside, in the address, while the POST envelope has the data folded inside and only the address visible" width="520">

Serve it with PHP's built-in development server:

```console
$ php -S localhost:8000
```

Visit `http://localhost:8000` and the form shows up. Fill it in, submit it, and nothing happens: the same page reloads, and what you typed is gone. You have not written the code that reads it yet.

## Superglobals: `$_GET`, `$_POST`, `$_SERVER`

Three of them matter for a script like this one. **`$_POST` holds the form fields sent in the body of a `POST` request**, as an associative array, one key per field name. `$_GET` holds the parameters of the query string, the part of the URL after the `?`; it is filled for any request, but by convention you read it on `GET` requests. `$_SERVER` describes the request and the server itself. In this script, you need `$_SERVER['REQUEST_METHOD']`, which is `'GET'` or `'POST'`, to know whether to show a blank form or process a submitted one.

<img src="images/ch10-form-submission.png" alt="A submitted form travels as a POST request whose body contains name=Alice and message=Hello, and PHP unpacks it into the $_POST array with a name key and a message key before the script starts" width="600">

There is also `$_REQUEST`, which merges `$_GET`, `$_POST` and cookie data into one array. Avoid it, because you cannot tell whether a value came from the URL or from the request body.

## Reading the submission

Add PHP at the top of `guestbook.php`, before the `<!DOCTYPE html>` line:

```php
<?php

$name = '';
$message = '';
$submitted = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'] ?? '';
    $message = $_POST['message'] ?? '';
    $submitted = true;
}
?>
```

The `if` checks whether a form was submitted. The null coalescing operator `??` (from [Chapter 3](ch03-02-data-types.md)) gives an empty string when a field is missing, so that you do not get an "undefined array key" warning. Further down the file, show the submission when there is one:

```php
<body>
    <h1>Guestbook</h1>

    <?php if ($submitted) { ?>
        <p>Thanks, <?= $name ?>. You wrote: <?= $message ?></p>
    <?php } ?>

    <form method="post">
```

`<?= $name ?>` is a short form of `<?php echo $name ?>`, to print one value in the middle of HTML. Reload, fill in the form, submit. The page greets you with exactly what you typed. To see the request itself, without a browser, try `curl`:

```console
$ curl -X POST -d "name=Alice&message=Hello there" http://localhost:8000/
```

The response contains `Thanks, Alice. You wrote: Hello there`. You did not need a browser to send it. **Anything that can send an HTTP request can fill in your form.**

## The page is not safe yet

That `<?= ?>` prints `$name` and `$message` straight into the page. Try it: submit `<b>bold</b>` as your name. The page shows your name in bold. **The browser treats any HTML a visitor types as part of your page.** You fix this in the next section.
