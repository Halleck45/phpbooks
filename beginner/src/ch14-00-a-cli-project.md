# A CLI Project: Building a Command Line Program

On Unix, you use `grep` to find the lines of a file that contain a word, for example in a log. Over the next six sections, you will write your own version. **phpgrep is a small command line tool that prints every line of a file containing a word**, and it is the biggest program in the book so far.

<img src="images/ch14-phpgrep.png" alt="A small elephant holding a magnifying glass over a sheet of text lines, with the two lines containing the searched word highlighted and printed out below" width="520">

Each section continues the program of the previous one, as in [Chapter 2](ch02-00-guessing-game-tutorial.md). In the first version, you read two arguments and print them. By the end, phpgrep searches a file, reports errors, reads an environment variable, and has tests. On the way you reuse most of what the book has taught: classes and constructor promotion from [Chapter 5](ch05-00-classes.md), exceptions from [Chapter 9](ch09-00-error-handling.md), PHPUnit from [Chapter 12](ch12-00-testing.md).

The program is small, but you have to parse arguments, read a file, handle an error (the file is missing) and add a feature (ignoring case). You will do all of these again in other programs.

Type the code as you go rather than pasting the final file. **You will see how the program changes from one section to the next, and why.** Keep the project once you are done, because you will improve it in [Chapter 15](ch15-00-functional-features.md).
