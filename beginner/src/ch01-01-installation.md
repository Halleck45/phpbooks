# Installation

## Opening a terminal

**A terminal is a conversation with your computer.** You type a command, press Enter, and the computer answers on the next line. You will run the examples of this book there, so start by finding yours.

<img src="images/ch01-terminal-chat.png" alt="A terminal drawn as a conversation: the person types a command, the computer answers" width="520">

**macOS.** Press `Cmd+Space`, type "Terminal", press Enter. That opens Terminal.app, and it is all you need.

**Linux.** Every desktop ships one, usually called Terminal, Konsole, or GNOME Terminal. Look in the applications menu, or try `Ctrl+Alt+T`.

**Windows.** Press `Win`, type "Terminal", and open Windows Terminal. It is the default on Windows 11 and available from the Microsoft Store on Windows 10. Inside it you can use Command Prompt or PowerShell; both work for this book.

## Do you already have PHP?

Ask your computer. Type this and press Enter:

```console
$ php -v
PHP 8.3.6 (cli) (built: ...) (NTS)
```

> [!TIP]
> In the terminal examples of this book, the `$` at the start of a line stands for the prompt your terminal shows while it waits for you. **Do not type it.** Type what follows.

Now read the answer. There are three possibilities:

- **It starts with `PHP 8`.** PHP is installed and recent enough. Skip ahead to [Hello, World!](ch01-02-hello-world.md).
- **It starts with `PHP 7` or lower.** You have an old version. Install a new one below.
- **It says something like `command not found`.** PHP is not installed yet. Read on.

## Installing PHP

**macOS.** Recent versions of macOS do not ship PHP at all. Install it with [Homebrew](https://brew.sh/):

```console
$ brew install php
```

**Linux.** Your distribution's package manager has it. On Ubuntu or Debian:

```console
$ sudo apt install php-cli
```

Distribution packages can lag a year or two behind. If the version you get is too old, the [Ondřej Surý repository](https://launchpad.net/~ondrej/+archive/ubuntu/php) tracks new releases closely.

**Windows.** Download the "Non Thread Safe" zip from [windows.php.net](https://windows.php.net/download/), unzip it somewhere simple like `C:\php`, and add that folder to your `PATH` so the terminal can find it. If you would rather have an installer do this for you, [Laragon](https://laragon.org/) or [WampServer](https://www.wampserver.com/) bundle PHP with a friendly setup.

**Anywhere, with Docker.** If you do not want to install anything on your machine, and Docker is already there:

```console
$ docker run --rm -it php:8.3-cli bash
```

This gives you a temporary shell, with PHP ready to go, inside a small isolated environment. What you do there does not change the rest of your computer.

## Checking it worked

**Close your terminal, open a new one**, and run `php -v` again. You should see a version number this time.

> [!TIP]
> A terminal learns the list of programs it knows when it starts. If you installed PHP and the terminal still says `command not found`, open a new one: that is usually enough.

## Good to know: two ways to run PHP

While reading about PHP online, you will run into names like `php-cli`, `php-fpm`, and `mod_php`. **They are the same language, run in different ways.**

<img src="images/ch01-two-hats.png" alt="PHP with two hats: one for the terminal, where it runs scripts directly, one for the web server, where it answers page requests" width="520">

You just installed the first one, **`php-cli`**. With it, you run a script from your terminal and see the result, as you would with Python or Ruby.

The second one is **the web server version**, used behind a server like nginx or Apache to answer page requests.

You will only need the first one until the chapters about the web.
