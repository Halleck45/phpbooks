# Web Development Basics

So far, you ran your programs in a terminal: you typed something, and the answer appeared on the next line. **On the web, your program receives an HTTP request from a browser and answers with an HTML page.** You write the same PHP, but you read the input and produce the output differently.

<img src="images/ch10-request-response.png" alt="The round trip of a web page: a browser sends an HTTP request with a URL and form data to a PHP script, the script runs, and an HTML page travels back to the browser" width="600">

This chapter builds a guestbook: a page with a form for a name and a message, a script that reads what was submitted, checks it, stores it, and lists everything anyone has written so far. In the first section, you read the submitted data, from the arrays PHP fills in before your code runs. In the second, you make sure that one visitor cannot use your page to attack another. In the third, you store the messages in a database, so that you still have them at the next request.

The page will look very plain: one HTML `<form>`, a few lines of inline styling, and PHP, without any framework. You will run it with `php -S`, PHP's built-in development server, which you will also use for the final project.

You will do the same things in the final project, with more code around them: reading `$_SERVER`, escaping output before it reaches HTML, and storing data safely.
