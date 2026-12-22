# Programming a Guessing Game

Let's build a game.

The rules are simple. **The computer secretly picks a number between 1 and 100. You type a guess. The computer answers "too small" or "too big", and you try again, until you find it.**

<img src="images/ch02-game-rules.png" alt="The rules of the guessing game as a three-panel comic: the computer thinks of a number, the player guesses, the computer answers too small or too big" width="600">

To write it, you need input, output, a decision, a loop, and a bit of cleaning up of what the user typed. You will use all of these in larger programs too.

**You will meet a few words you do not fully understand yet, and that is normal.** You see the program work first, and [Chapter 3](ch03-00-common-programming-concepts.md) goes back and explains each piece.

## The game on one drawing

Before typing anything, here is the whole program as a drawing. Every box will become a few lines of PHP.

<img src="images/ch02-flowchart.png" alt="Flowchart of the guessing game: pick a secret number, ask for a guess, read it, check it is a number, compare it to the secret, answer too small, too big, or you win, and loop back until the win" width="520">

Read it once from top to bottom. The program picks a secret, asks for a guess, and reads the answer. If it is not a number, it asks again. Otherwise, it compares it to the secret and answers "too small", "too big", or "you win". It stops when the guess is right.

Now let's build it, one box at a time.

## Step 1: asking the player

Create a file called `guessing_game.php`:

```php
<?php

echo "Guess the number!\n";
echo "Please input your guess.\n";

$guess = trim(fgets(STDIN));

echo "You guessed: {$guess}\n";
```

Run it, type a number, press Enter:

```console
$ php guessing_game.php
Guess the number!
Please input your guess.
42
You guessed: 42
```

The first two lines you already know: `echo` prints text. The interesting line is the one in the middle, and it does three things at once. Let's read it from the inside out.

**`fgets(STDIN)` waits for the player to type a line and press Enter, then hands that line to the program.** `STDIN` is the name of the channel where keyboard input arrives, the same one every command line tool reads from.

<img src="images/ch02-stdin-trim.png" alt="Keyboard input travelling through the STDIN channel into the program as the text 42 followed by a newline character, which trim() cuts off" width="600">

The line you get also includes the Enter key itself, as an invisible newline character at the end. You almost never want it, so **`trim()` cuts it off**. `trim()` removes spaces and line breaks from both ends of a text, and wrapping it around `fgets(STDIN)` is very common.

Finally, `$guess = ...` stores the result. **`$guess` is a variable: a labeled box where the program keeps a value to use later.** In PHP every variable name starts with `$`. You do not have to declare it first or give its type: the variable exists as soon as you put something in it.

<img src="images/ch02-variable-box.png" alt="A box labeled $guess with the text 42 inside it" width="300">

The last line shows the box's content back to the player. Inside double quotes, `{$guess}` is replaced with whatever the variable holds. The curly braces are optional for a simple name like this one, but they show clearly where the name ends, and you will need them for longer expressions.

## Step 2: picking a secret number

The computer needs a number to hide. PHP has a function for exactly that:

```php
<?php

$secretNumber = random_int(1, 100);

echo "Guess the number!\n";
echo "The secret number is between 1 and 100.\n";
echo "Please input your guess.\n";

$guess = trim(fgets(STDIN));

echo "You guessed: {$guess}\n";
```

**`random_int(1, 100)` returns a random whole number between 1 and 100**, both included, and we store it in a second box, `$secretNumber`.

> [!TIP]
> You can also use `random_int()` where security matters, for example to generate a code, so use it whenever you need a random number in PHP.

Run the program a few times. The secret changes each time, but you cannot tell yet, because nothing compares it to your guess. Let's fix that.

## Step 3: comparing

```php
<?php

$secretNumber = random_int(1, 100);

echo "Guess the number!\n";
echo "Please input your guess.\n";

$guess = (int) trim(fgets(STDIN));

if ($guess < $secretNumber) {
    echo "Too small!\n";
} elseif ($guess > $secretNumber) {
    echo "Too big!\n";
} else {
    echo "You win!\n";
}
```

**The `if` block is the decision from the drawing.** PHP checks the first condition: is the guess smaller than the secret? If so, it prints "Too small!" and skips the rest. If not, it checks the second condition. If neither is true, the guess is neither smaller nor bigger, so it must be equal, and the `else` branch runs. Exactly one of the three messages is printed.

There is a second change, small and easy to miss: `(int)` in front of `trim(fgets(STDIN))`.

<img src="images/ch02-string-vs-int.png" alt="The text 42, drawn as two separate characters in quotes, next to the number 42, with (int) as the arrow converting one into the other" width="480">

**Everything that comes from the keyboard arrives as text.** When the player types 42, the program receives the two characters "4" and "2", not the number forty-two. PHP can compare text and numbers, but the result is sometimes surprising. **`(int)` converts the text into an integer**, so both sides of `<` are numbers.

[Chapter 3](ch03-00-common-programming-concepts.md) returns to this idea, called type juggling.

## Step 4: trying again

Right now, the game ends after one guess, win or lose. The drawing has an arrow going back up. In PHP, that arrow is a loop:

```php,norun
<?php

$secretNumber = random_int(1, 100);

echo "Guess the number!\n";

while (true) {
    echo "Please input your guess.\n";
    $guess = (int) trim(fgets(STDIN));

    if ($guess < $secretNumber) {
        echo "Too small!\n";
    } elseif ($guess > $secretNumber) {
        echo "Too big!\n";
    } else {
        echo "You win!\n";
        break;
    }
}
```

**`while (true)` means "repeat this block forever".** You need a way out of it. **The exit is `break`**: when PHP runs it, it leaves the loop and carries on after the closing brace. We put `break` in the winning branch only, so the loop keeps asking until the player finds the number, then stops.

<img src="images/ch02-loop-track.png" alt="A running track drawn as a loop, with a door marked break leading out and a shortcut marked continue leading back to the start line" width="520">

## Step 5: dealing with nonsense

If you type `banana` instead of a number, `(int) "banana"` becomes `0` without any error or warning, and the game treats it as a guess. Let's check the input first:

```php,norun
<?php

$secretNumber = random_int(1, 100);

echo "Guess the number!\n";

while (true) {
    echo "Please input your guess.\n";
    $input = trim(fgets(STDIN));

    if (!is_numeric($input)) {
        echo "That doesn't look like a number, try again.\n";
        continue;
    }

    $guess = (int) $input;

    if ($guess < $secretNumber) {
        echo "Too small!\n";
    } elseif ($guess > $secretNumber) {
        echo "Too big!\n";
    } else {
        echo "You win!\n";
        break;
    }
}
```

**`is_numeric()` answers a yes-or-no question: does this text look like a number?** The `!` in front flips the answer, so the `if` reads "if the input is not numeric". In that case we print a friendly message and hit `continue`.

**`continue` is the other door in the drawing.** Where `break` leaves the loop, `continue` jumps straight back to the top for another round, skipping everything below it. When the player makes a typo, the game asks again.

> `break` leaves the loop. `continue` starts the next round.

## Play it

Run the game and win it. Then look back at the drawing: every box is now in your file. Picking the secret, asking, reading, checking, comparing, answering, looping back.

In about thirty lines, the program:

- **reads input** from the keyboard, with `fgets()` and `trim()`,
- **makes decisions**, with `if`, `elseif`, and `else`,
- **repeats itself**, with `while`, `break`, and `continue`,
- **converts text to numbers**, with `(int)`,
- **refuses bad data** politely, with `is_numeric()`.

Keep the file: you will use it again in Chapter 3. In [Chapter 14](ch14-00-a-cli-project.md), you will build a larger command line tool.
