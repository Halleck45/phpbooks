# Background Work with Queues and Processes

Suppose a user uploads a photo, and you have to resize it, make three thumbnails, and send a confirmation by email. If you do all of this during the request, the user may wait eight seconds before seeing "Upload successful".

**You can answer the user first, and do this work later, in a different process.**

## Job queues

At a dry cleaner, you leave your coat, get a ticket, and go. They clean it after you have left.

A job queue works in the same way. **During the request, your code writes a small message, such as "resize image #482 for user #17", and adds it to a queue.** Then it answers the user right away: "Upload received, processing". Meanwhile, one or more separate PHP processes, called **workers**, read the queue in a loop. When a message appears, a worker takes it and does the work.

<img src="images/ch18-job-queue.png" alt="A dry cleaner counter: the request hands the visitor a ticket and drops the job envelope onto a conveyor belt labeled queue, which carries it to workers in the back room" width="600">

The messages are usually stored in a tool such as Redis, RabbitMQ or Amazon SQS, and Laravel and Symfony both include code to work with them. For a small project, you could use a database table and a `SELECT ... WHERE processed = false`.

The workers are ordinary PHP, run from the command line, usually kept alive by a process supervisor:

```console
$ php worker.php
Waiting for jobs...
Processing job: resize-image #482
Done.
Waiting for jobs...
```

That worker script loops forever: check the queue, handle whatever is there, loop again. **It is a long-running PHP process**, one of the exceptions of the [previous section](ch18-01-request-model.md): its variables and its database connection stay in memory from one job to the next.

## Starting a process yourself

Sometimes you only want to run another program from your script. **You can start a process directly from PHP.**

With `proc_open()`, you start a command, which can be another PHP script, and you can write to its input and read its output and errors while it runs.

There is also the `pcntl` extension, which lets a PHP script fork itself into several copies with `pcntl_fork()`. The copies run in parallel, each with its own memory. This only works on Unix-like systems, not on Windows, and is meant for command-line programs, not for web pages.

**To do some work after the response, use a job queue first**, because it is easier to get right.
