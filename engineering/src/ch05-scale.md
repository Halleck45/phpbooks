# Scale

**To serve more traffic with PHP, you add identical workers behind a load balancer. This is simple because PHP processes share no memory, so you have nothing to synchronize between them.** This is called horizontal scaling. The same approach works for stateless services in other languages. In PHP, it is the default, because of the execution model described in [The Runtime](ch02-runtime.md).

## Adding workers

PHP-FPM manages a pool of processes, each handling one request at a time. No worker holds data that another one needs, so a load balancer can send any request to any worker, on any machine. To double your capacity, you add a second machine with the same configuration. You also avoid the bugs that appear when two processes hold different versions of the same data.

Wikimedia, which I describe in [Who Runs PHP](ch03-who-runs-php.md), runs MediaWiki in seven data centers on four continents. Each PHP worker answers its requests independently, and the locations share data only through the caching and routing layers that Wikimedia's engineers set up.

<div class="chart">

{{#include charts/ch05-datacenters.svg}}

</div>

To add another location, the engineers would deploy the same application there and direct some traffic to it. They would not have to change the PHP code to synchronize the workers' memory. They would still have to decide how the new location reaches the database and the cache.

## Where to keep shared data

For this to work, you cannot keep anything in a PHP process that you need after the request. Store user sessions, cached query results, and uploaded files in a database, a cache server, or shared storage, because the next request from the same user may go to another worker or another machine. The same is true of any stateless web application. Developers who are new to PHP are sometimes surprised that a value stored in a variable is gone on the next request.

<img src="images/ch05-scale.png" alt="A row of five identical market stalls, an elephant serving at each, with one shared warehouse behind them; a person wheels in a sixth stall, still folded, to add to the row." width="560">

## Handling more work in one process

In [The Runtime](ch02-runtime.md), I listed four ways to handle several tasks in one PHP process: AMPHP, ReactPHP, Swoole or OpenSwoole, and Fibers. They are useful when your application spends most of its time waiting, for example with many slow backends, a chat server, or webhooks to send to many recipients. While one task waits, the process works on another, so you need fewer workers. You still run only one task at a time in each process, so this does not help with CPU-bound work.

## Containers

If you run PHP in containers, each worker pool has its own filesystem and dependencies, so you deploy the same thing everywhere. PHP still handles requests in the same way, and you scale in the same way: an orchestrator starts more identical containers behind a load balancer. You do not need a proprietary orchestration product for this, as you can check in the PHP-FPM documentation. I did not find a vendor-neutral source that compares the image size or start time of PHP containers with those of other languages, so I give no figure.

> **The limit.** When you move data out of the PHP process, your database and cache servers have to handle the load of all the workers. If you add PHP workers without scaling the database, the database becomes the bottleneck. With the worker-mode servers described in [The Runtime](ch02-runtime.md), you also have to watch memory: a worker that runs for hours can use more and more of it, which is why the authors of FrankenPHP recommend periodic restarts.

**What to verify yourself.** If you run PHP-FPM, look at `pm.max_children` in its pool configuration. This is the maximum number of worker processes in the pool. Multiply it by the memory used by one worker, and compare the result with the memory of the machine. If you are evaluating a worker-mode server, find out how and when it restarts its workers, and include that in your capacity planning.

[Who Maintains It](ch06-who-maintains-it.md) covers the people who write and maintain PHP applications.
