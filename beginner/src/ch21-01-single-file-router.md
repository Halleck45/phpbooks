# A Single-File Router with PHP's Built-in Server

When a browser asks for `/about`, the server has to choose which code to run. **The part of a web application that does this is called a router.** Web frameworks include one. In this section, you write a very small one yourself.

## PHP's built-in development server

You need a web server to receive the requests, and there is one inside the `php` command. Use it only for development, not in production:

```console
$ php -S localhost:8000 router.php
[Thu Aug 20 10:00:00 2026] PHP 8.3.0 Development Server (http://localhost:8000) started
```

That command starts a server on port 8000 and sends *every* incoming request through `router.php`. For each request, your script decides what to send back.

## The router itself

Create `router.php`:

```php
<?php

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$routes = [
    '/' => function (): string {
        return "Welcome to the home page.\n";
    },
    '/about' => function (): string {
        return "This is a tiny PHP application, built without a framework.\n";
    },
];

header('Content-Type: text/plain');

if (isset($routes[$uri])) {
    echo $routes[$uri]();
} else {
    http_response_code(404);
    echo "404 Not Found: {$uri}\n";
}
```

Read it from the top. **`$_SERVER['REQUEST_URI']` is where PHP puts the path the browser asked for**: `/`, `/about`, whatever was typed or clicked. `parse_url(..., PHP_URL_PATH)` cuts off any query string (`?foo=bar`), so `/about?ref=email` and `/about` land on the same route.

<img src="images/ch21-router-switchboard.png" alt="A request for /about arrives at a lookup table with one row per path; the matching row leads to the code that answers, and a bin at the bottom collects everything else as a 404" width="560">

`$routes` is an associative array, with a path on the left, and on the right a closure that returns the response. **If the path is in the array, the router calls the closure and prints the result.** Otherwise it answers with a 404 error.

Try it, with the server still running in another terminal:

```console
$ curl http://localhost:8000/
Welcome to the home page.

$ curl http://localhost:8000/about
This is a tiny PHP application, built without a framework.

$ curl http://localhost:8000/nonexistent
404 Not Found: /nonexistent
```

Now add a route of your own: a `/contact` key with a closure returning any text you like. Save, and ask `curl` for it. No restart needed, since the server runs `router.php` fresh on every request.

## What is missing

With this router, you cannot use parameters in a path (`/users/{id}`), or run different code for `GET` and `POST` on the same path. You can do both with the router of a framework.

If you wrote the HTML of each page inside these closures, the file would soon be hard to read. In the next section, you move it elsewhere.
