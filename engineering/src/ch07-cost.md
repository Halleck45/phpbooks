# Cost

**PHP is free, under a permissive license, and so are the packages on its public registry. You will spend almost all of your budget on hosting, staff, and maintenance.** This chapter covers the license, the packages, the infrastructure PHP needs, and the security features it includes.

## The license

PHP is distributed under the PHP License, a permissive license approved by the OSI. You do not have to publish the source code of what you build with it. PHP 8.4 uses version 3.01 of this license. Version 4, based on the Modified BSD (BSD-3-Clause) text, will apply from PHP 8.6, which had not been released as of September 2026. With either version, there is no fee, no registration, and no usage report.

## The packages

Composer, PHP's dependency manager, downloads packages from a public registry called Packagist, open since April 2012.

| Metric | Approximate figure |
|---|---|
| Published packages | ~468,000 |
| Published versions | ~5.8 million |
| Cumulative installs since April 2012 | ~200 billion |

These counters change continuously, and I read them when writing this chapter. With this many packages, there is a good chance that you will find one for a common need. It costs nothing to install, but someone on your team has to review it.

Anyone can publish on Packagist, and nobody reviews the packages first. When you install one, Composer checks it against a hash in your project's lockfile, so you get the same code that your team reviewed. The hash does not tell you whether that code was safe in the first place, so your team still has to check it, as with any other language.

## The infrastructure

<img src="images/ch07-cost.png" alt="An elephant carrying the same small suitcase walks through three doorways in turn, a brick garage, a small rented room and a yard of shipping containers, without ever opening it; a blank price tag hangs from the handle." width="560">

To run a PHP application with PHP-FPM, described in [The Runtime](ch02-runtime.md), you need a POSIX-compliant operating system, a web server, and PHP. You do not need a proprietary serverless platform. You can run the same application on your own machine, on a small virtual server, or in a container orchestrator, without redesigning it.

This is useful if you have to keep your data in a given country, or on a sovereign cloud. You can choose infrastructure that meets those rules, because PHP does not depend on one vendor's platform.

> **The limit.** This only applies to PHP itself. If your team also uses a managed database, a managed queue, or monitoring tools from one cloud provider, you depend on that provider, whatever the language of your application.

## Security features

PHP has a reputation for being insecure (see [The Reputation](ch01-introduction.md)). It now includes what you need for three common tasks. You hash and check passwords with `password_hash` and `password_verify`. You encrypt data with Libsodium, bundled with PHP since version 7.2. You prevent SQL injection with PDO's prepared statements, where the query is separate from the data. Your team still has to use them: developers can write an insecure application in any language.

## Costs I could not source

I did not find a comparison of hosting costs between PHP and other languages that does not come from a hosting vendor's marketing, so I left it out. I also cannot tell you whether a PHP developer costs more or less than another developer in your market, as explained in [Who Maintains It](ch06-who-maintains-it.md). Get quotes for both before you compare languages.

**What to verify yourself.** Open [packagist.org/statistics](https://packagist.org/statistics) and compare the current counts with the ones printed here. Then open [php.net/license](https://php.net/license) and check which license applies to the PHP version you plan to use.

You also need to plan for upgrades. [Governance and Versions](ch08-governance-and-versions.md) covers how often PHP changes and how long each version is supported.
