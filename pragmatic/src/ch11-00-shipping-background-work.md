# Shipping Background Work

Background work is anything that should not block the user's request, such as sending a confirmation email or resizing an uploaded image, and anything that runs on a schedule, such as a monthly report generated at 2 a.m. **For the first kind, use a queue and a worker process; for the second, a scheduler.**

<img src="images/ch11-kitchen-rail.png" alt="A restaurant in cross-section. At the front counter, a small elephant hands a person a receipt at once. In the kitchen behind, a rail of order tickets and two elephants in chef hats working through them one by one" width="560">

- [Laravel: Queues and Horizon](ch11-01-laravel-queues-horizon.md): jobs on a queue, a worker to run them, and a dashboard to watch them.
- [Symfony: The Messenger Component](ch11-02-symfony-messenger.md): one message bus for background jobs and for talking between services.
- [WordPress: WP-Cron and the Action Scheduler](ch11-03-wordpress-wp-cron-action-scheduler.md): what WordPress uses for scheduled tasks, and how to make them run on time.
