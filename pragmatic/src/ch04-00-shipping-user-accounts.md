# Shipping User Accounts

Sign-up, login, "forgot password," and knowing who is looking at the screen right now: you will need these in nearly every application, and you should almost never write them yourself. **For password hashing, sessions, and the security details around them, use a well-maintained package.** Its maintainers have already dealt with timing attacks, session fixation, and rate limiting.

<img src="images/ch04-front-desk.png" alt="A reception desk where a small elephant in a cap checks the badge of the first person in a short queue. Behind the desk, a rack of keys and a door marked with a padlock" width="560">

- [Laravel: Breeze, Fortify, and Jetstream](ch04-01-laravel-breeze-fortify.md): three official starter kits, from "just the views" to a full team-based SaaS scaffold.
- [Symfony: The Security Bundle](ch04-02-symfony-security-bundle.md): authentication and authorization driven by configuration.
- [WordPress: Roles, Capabilities, and Application Passwords](ch04-03-wordpress-roles-capabilities.md): what WordPress core already ships, and when it is enough.
