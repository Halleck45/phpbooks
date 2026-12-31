# Structuring a Small MVC-Style App

With ten more routes, `router.php` would be hard to read. A common way to organize a web application is **Model, View, Controller**, or MVC: **the controller decides what to do for a request, and the view contains the HTML.** The model is the part that handles the data; you do not need one here, because this application does not store anything.

## Controllers

Here, a controller is a class where each method handles one route and returns the response as a string:

```php
<?php

class HomeController
{
    public function index(): string
    {
        return render('home', ['title' => 'Welcome']);
    }
}

class AboutController
{
    public function show(): string
    {
        return render('about', [
            'title' => 'About',
            'description' => 'A tiny PHP application, built without a framework.',
        ]);
    }
}
```

These methods do not read `$_SERVER`: only the router does. **You can therefore test a controller easily**: call `(new HomeController())->index()` and check the string it returns.

## Views

The controllers call `render()`, which you will write below. **It loads a view: a file that contains HTML, with a little PHP for the parts that change.** You did the same in the guestbook.

Create `views/home.php`. It starts with HTML, so there is no `<?php` at the top:

```html
<!DOCTYPE html>
<html>
<head><title><?= htmlspecialchars($title) ?></title></head>
<body>
    <h1><?= htmlspecialchars($title) ?></h1>
    <p>This page was rendered from views/home.php.</p>
</body>
</html>
```

Then write `render()`, a function that loads a view and gives it some data:

```php
<?php

function render(string $view, array $data = []): string
{
    extract($data);
    ob_start();
    include __DIR__ . "/views/{$view}.php";
    return ob_get_clean();
}
```

**`extract()` turns each key of `$data` into a local variable**: `'title' => 'Welcome'` becomes `$title`, visible inside the included file. **`ob_start()` and `ob_get_clean()` are output buffering.** Without them, PHP would send the HTML of the view directly to the browser. With them, you get the HTML as a string, and the controller can return it.

<img src="images/ch21-output-buffer.png" alt="Without output buffering, a view's HTML flows straight to the browser; with ob_start(), a bucket catches it and hands it back to the controller as a string" width="600">

Back in the view, `<?= ... ?>` is shorthand for `<?php echo ... ?>`, and `$title` goes through `htmlspecialchars()` before it is printed. Do this for every value, as in [Chapter 10](ch10-02-validation-and-xss.md).

## Wiring the router to controllers

Update `router.php` to dispatch to controller methods instead of inline closures:

```php,norun
<?php

require __DIR__ . '/render.php';
require __DIR__ . '/controllers.php';

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$routes = [
    '/' => [HomeController::class, 'index'],
    '/about' => [AboutController::class, 'show'],
];

if (isset($routes[$uri])) {
    [$class, $method] = $routes[$uri];
    echo (new $class())->{$method}();
} else {
    http_response_code(404);
    echo "404 Not Found: {$uri}";
}
```

`$routes` now maps each path to a `[class, method]` pair instead of a closure. `[$class, $method] = $routes[$uri]` is the destructuring syntax from [Chapter 19](ch19-02-destructuring.md); `new $class()` builds the controller, and `->{$method}()` calls the method on it.

Here is what happens for one request:

<img src="images/ch21-request-path.png" alt="The round trip of one request: the browser asks for a path, the router finds the controller and method in its table, the controller calls render(), which fills the view and captures its HTML, and the HTML travels back to the browser" width="620">

The browser asks for `/`. The router finds `HomeController` and `index` in its table, builds the controller, and calls the method. The method calls `render('home', ...)`, which includes `views/home.php` with its output captured and returns the HTML as a string. The router prints it, and PHP sends it to the browser.

**In a framework, these steps are similar**: it finds the class and the method for the request, calls the method, and sends the result.

Try it: `/about` has a controller but no view. Write `views/about.php` on the model of `home.php`, with `$description` in it, and ask `curl` for `/about`.
