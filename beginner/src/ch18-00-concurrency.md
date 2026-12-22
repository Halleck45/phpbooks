# Concurrency in PHP: A Brief Tour

This chapter is optional: you can skip it and come back later.

Concurrency means doing several things at the same time, with threads or processes for example. **In an ordinary PHP application, you do not have to manage concurrency yourself**, because the web server runs many PHP processes for you.

The chapter answers two questions. Why do PHP developers rarely use threads, unlike Java or C# developers? The first section explains [the request model](ch18-01-request-model.md). How do you send a welcome email without making the user wait for it? The second covers [queues and background processes](ch18-02-queues-and-processes.md).
