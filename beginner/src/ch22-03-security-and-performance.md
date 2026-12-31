# Security and Performance

## Security

In [Chapter 10](ch10-02-validation-and-xss.md), you learned how to prevent XSS and SQL injection, and what CSRF is. **Here are other topics to learn before you put an application on the internet.**

Authentication is checking who the user is, and authorization is checking what they are allowed to do. To store passwords, use PHP's `password_hash()` and `password_verify()`. To remember a logged-in user from one request to the next, use sessions. To let users log in with an account from another site, use OAuth.

**The packages you install can also have security problems.** Run `composer audit` to compare them with a database of known vulnerabilities. If you install the Roave Security Advisories package, Composer refuses to install a version with a known problem.

The OWASP Top 10 is a list of the most important security risks for web applications, updated every few years. Read it once to learn about the risks this book does not cover.

Never commit a password or an API key to a repository. Put them in environment variables, as in [Chapter 14](ch14-05-working-with-environment-variables.md), or in a dedicated tool such as Vault or a cloud provider's secrets manager.

## Performance and observability

Without Opcache, PHP compiles your source code to bytecode on every request, then throws the result away. **Opcache keeps that compiled bytecode between requests**, so make sure it is enabled in production.

If some data takes a long time to compute or fetch, you can store it in a cache such as Redis or Memcached, and read it from there in the next requests.

To find out what is slow in production, do not use the Xdebug profiler from [Chapter 13](ch13-02-xdebug.md), because it slows PHP down too much. Use Blackfire, or a monitoring service like Datadog or New Relic.

**In production, you cannot add a `var_dump()` and run the request again**, so record what happens as it happens. To learn more, search for structured logs, metrics, and distributed tracing.
