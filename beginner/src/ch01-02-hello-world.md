# Hello, World!

Your first program prints a sentence.

Open your text editor, create a file called `hello.php`, anywhere you like, and type these lines in it:

```php
<?php

echo "Hello, world!\n";
```

Save it. Then, in your terminal, go to the folder where you saved it and run:

```console
$ php hello.php
Hello, world!
```

That is a complete PHP program. It is short, and **every character in it has a purpose**. Let's take it apart.

<img src="images/ch01-hello-anatomy.png" alt="The hello.php program with each part labeled: the opening tag, echo, the string, the newline, and the semicolon" width="560">

## `<?php`, the opening tag

PHP was created to add small bits of logic inside web pages. For that reason, a PHP file is plain text by default, and **only what sits between `<?php` and `?>` is treated as code**. Everything outside the tags is sent to the output exactly as written.

<img src="images/ch01-php-island.png" alt="A page of plain text with one island of PHP code inside opening and closing tags" width="480">

In a file that contains only code, like ours, you write the opening tag once, at the very top, and nothing else. Two habits follow from this.

- **Nothing goes before `<?php`.** Not even a blank line, because that blank line would be sent to the output before your program even starts.
- **Do not close the tag at the end of the file.** Developers leave `?>` out on purpose: a stray space or newline after a closing tag is sent to the output too, and because you cannot see it, the bug is hard to find.

## `echo`, to print text

**`echo` prints whatever follows it.** You will use it constantly. You will also meet `print`, which does almost the same thing, and `printf`, for text that needs formatting.

`echo` is not a function, so it does not need parentheses. `echo("Hello")` works too, but you will mostly see it without them.

## `"Hello, world!\n"`, the text

Text between quotes is called a **string**. This one ends with `\n`, which means "go to the next line", the same as pressing Enter. Without it, the next thing the program prints would land right after the exclamation mark.

PHP has two kinds of quotes, and the difference matters. **Double quotes** tell PHP to look inside the text and translate special sequences such as `\n`. **Single quotes** tell PHP to leave the text alone: `'Hello, world!\n'` prints a literal backslash followed by an `n`.

You will use both kinds all the time.

## `;`, the full stop

**Every statement in PHP ends with a semicolon**, the way sentences end with a period. If you forget one, PHP reports an error, but often on another line. Try it: remove the semicolon and add a second line.

```php
<?php

echo "Hello, world!\n"
echo "Nice to meet you.\n";
```

```console
$ php hello.php
PHP Parse error:  syntax error, unexpected token "echo", expecting "," or ";" in hello.php on line 4
```

PHP reports line 4, but the semicolon is missing on line 3. PHP only noticed the problem when it reached the next word.

<img src="images/ch01-semicolon-detective.png" alt="A detective pointing at an innocent line of code while the real culprit, a missing semicolon on the line above, hides just behind" width="420">

> [!TIP]
> When an error points at a line that looks fine, **check the line just above**.

## Running it, again and again

`php hello.php` hands your file to PHP, which reads it from top to bottom and does what it says. You have no compile step to run first.

<img src="images/ch01-edit-run-look.png" alt="The three-step loop of PHP programming: edit the file, run it, look at the result, and around again" width="420">

You will repeat these three steps throughout the book: edit the file, run it, look at the result. **Whenever you wonder what a piece of code does, run it.**

For quick one-liners, PHP also has an interactive mode. Type `php -a` and you get a prompt where each line runs as soon as you press Enter:

```console
$ php -a
Interactive shell

php > echo "Hello, world!\n";
Hello, world!
php > exit
```

Use it to check a detail, and write your programs in files.

You have now written, run, broken, and fixed a PHP program. In [Chapter 2](ch02-00-guessing-game-tutorial.md), you build a game.
