# Shipping Real-Time Features

This chapter covers notifications, presence dots, chat widgets and dashboard numbers that update without a page refresh. With PHP's request and response model, you do not normally hold a connection open to push updates, so you need a push server. **You can run it yourself or pay someone to run it.**

<img src="images/ch07-switchboard.png" alt="A small elephant at a telephone switchboard plugs in one cable. Wires run to four windows where four people look at screens that all light up at the same instant, nobody touching them" width="560">

- [Laravel: Reverb and Livewire Without Writing JavaScript](ch07-01-laravel-reverb-livewire.md) combines Laravel's self-hosted WebSocket server with components that re-render themselves.
- [Symfony: UX Turbo and Mercure](ch07-02-symfony-ux-turbo-mercure.md) uses Mercure, an open real-time protocol.
- [Nextcloud Talk: Real-Time Built Into a Larger Platform](ch07-03-nextcloud-talk.md) shows how a large PHP application handles chat and calls.
- [Pusher ($): Managed WebSockets Without Running Your Own Server](ch07-04-pusher-managed-websockets.md) runs the WebSocket servers for you, for a subscription.
