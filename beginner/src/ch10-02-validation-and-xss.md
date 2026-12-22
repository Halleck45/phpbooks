# Validating Input and Preventing Cross-Site Scripting

Submit `<script>alert('hello from your own guestbook')</script>` as a message. The browser runs it. A guestbook that prints `$_POST` values straight into HTML lets any visitor add scripts to the page. **This is called cross-site scripting, or XSS: an attacker runs their own JavaScript in your page, in your visitors' browsers.** The risk is high in a guestbook, because you store the messages and show them to everyone.

## Escaping output

To prevent this, *escape* any text from a user before you put it inside HTML, so that the browser shows it as text. In PHP, you do this with `htmlspecialchars()`. It converts the characters that have a meaning in HTML (`<`, `>`, `&`, and quotes) into their entity equivalents (`&lt;`, `&gt;`, `&amp;`, and so on), which the browser displays as the original characters:

```php,norun
<?php if ($submitted) { ?>
    <p>Thanks, <?= htmlspecialchars($name) ?>. You wrote: <?= htmlspecialchars($message) ?></p>
<?php } ?>
```

<img src="images/ch10-escaping.png" alt="Before and after escaping: the text <b>hi</b> printed raw is rendered by the browser as bold text, while the same text passed through htmlspecialchars() becomes &lt;b&gt;hi&lt;/b&gt; and is displayed as the literal characters" width="600">

Submit the `<script>` message again. The page now shows the literal text `<script>alert('hello from your own guestbook')</script>`, and nothing runs. Since PHP 8.1, `htmlspecialchars()` escapes quotes as well as angle brackets by default.

**Pass every value that came from outside your script through `htmlspecialchars()` before you print it inside HTML.** Do it even for values that look safe, such as a name: someone can type a `<script>` tag there too.

## Validating the input

You also need to check that the input is acceptable. A name of two thousand characters, or a message made only of spaces, is not dangerous, but you should refuse it. Expand the form handling to check for problems and collect them:

```php
<?php

$name = '';
$message = '';
$submitted = false;
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $message = trim($_POST['message'] ?? '');
    $submitted = true;

    if ($name === '') {
        $errors[] = 'Name cannot be empty.';
    } elseif (mb_strlen($name) > 60) {
        $errors[] = 'Name is too long.';
    }

    if ($message === '') {
        $errors[] = 'Message cannot be empty.';
    } elseif (mb_strlen($message) > 500) {
        $errors[] = 'Message is too long.';
    }
}
?>
```

`trim()` removes whitespace from both ends, so a message made only of spaces counts as empty. `mb_strlen()` counts characters, where `strlen()` counts bytes, as explained in [Chapter 8](ch08-02-strings.md). The errors are collected in an array, so the visitor sees all of them at once.

<img src="images/ch10-validate-escape.png" alt="A PHP script drawn as a house with two doors: at the entrance, validation checks the incoming data and turns bad input away; at the exit, escaping wraps every value before it leaves for the browser" width="600">

Show the errors, and put the submitted values back into the form (escaped, as always), so that visitors do not have to type a long message again:

```php
<?php if ($errors) { ?>
    <ul>
        <?php foreach ($errors as $error) { ?>
            <li><?= htmlspecialchars($error) ?></li>
        <?php } ?>
    </ul>
<?php } elseif ($submitted) { ?>
    <p>Thanks, <?= htmlspecialchars($name) ?>. You wrote: <?= htmlspecialchars($message) ?></p>
<?php } ?>

<form method="post">
    <p><label>Name: <input type="text" name="name" value="<?= htmlspecialchars($name) ?>"></label></p>
    <p><label>Message: <textarea name="message"><?= htmlspecialchars($message) ?></textarea></label></p>
    <p><button type="submit">Sign the guestbook</button></p>
</form>
```

Look at `value="<?= htmlspecialchars($name) ?>"` inside the `<input>` tag. **You also need to escape values inside an HTML attribute**: an unescaped `"` in the value would let a visitor close the attribute early and write their own.

## A related risk: CSRF

Another common attack is **CSRF**, cross-site request forgery: another site tricks a visitor's browser into submitting a form to *your* site on their behalf, using whatever session they are already logged into. The usual defense, a hidden token generated per form and checked on submission, is more than this small guestbook needs. You will need it as soon as users can log in to your site.

The guestbook now validates its input and escapes its output, but it does not store anything yet: when you reload the page, the message is gone. The next section fixes that.
