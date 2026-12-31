# Who Runs PHP

**PHP runs most websites, but only about one professional developer in five uses it.** The two numbers come from different sources and measure different things, so you need both.

W3Techs, which crawls live websites, finds PHP on **69.9 percent of all websites whose server-side language it can detect**, as of 2026-09-17. As I explain in [The Reputation](ch01-introduction.md), this figure changes continuously. In the Stack Overflow Developer Survey 2025, 19.1 percent of 24,759 professional developers said they use PHP, compared with 68.8 percent for JavaScript, 54.8 percent for Python, 48.8 percent for TypeScript, 29.9 percent for C#, and 29.6 percent for Java.

<div class="chart">

{{#include charts/ch03-adoption.svg}}

</div>

In this chart, PHP is behind JavaScript, Python, TypeScript, C#, and Java, and ahead of Go and Ruby, at 17.4 and 6.9 percent.

W3Techs counts websites. Many are small shops, blogs, and content sites built once with a CMS, and Drupal, Joomla, TYPO3, and WordPress are all written in PHP. Stack Overflow counts developers who chose to answer a survey about their daily work. One developer can build many websites, and many developers write software that is not a website.

<img src="images/ch03-who-runs.png" alt="A street where almost every shopfront carries a small elephant sign, while only three people in the crowd on the pavement wear an elephant badge; an elephant on the corner counts both with a clipboard." width="560">

If you are planning to hire, look at the developer survey, which is closer to "how many people already know this language". If you want to know how often you will find PHP in hosting tools, CMS plugins, or other companies' systems, look at the share of websites.

## An example at scale: Wikimedia

Wikimedia documents its infrastructure in detail on its own engineering wiki. MediaWiki, the software behind Wikipedia and its sister projects, is roughly 70 percent PHP by Wikimedia's own account, or close to two million lines of PHP maintained by Wikimedia. It runs in seven data centers: three in the United States, two in Europe, one in Asia, and one in South America. Varnish and Apache Traffic Server cache pages in front of the application, and APCu and Memcached cache data behind it.

<div class="chart">

{{#include charts/ch05-datacenters.svg}}

</div>

Wikipedia is one of the ten most visited sites in the world, and it runs with the shared-nothing model described in [The Runtime](ch02-runtime.md). Each visitor is answered by the nearest data center, and PHP handles each request independently of the others. The source is a wiki page that Wikimedia updates over time, and I read it on 2026-09-17.

This is one organization, which has invested a lot in caching and routing. It shows that PHP can work at that scale, but not how many PHP applications reach it.

## Meta and Slack

You may expect to find Meta and Slack in this chapter, because Meta's early code was written in PHP. Both now use Hack, a language derived from PHP, on a runtime called HHVM, which stopped being compatible with PHP years ago. I therefore do not count them as PHP users.

> **The limit.** Wikimedia is the only large case for which I found a current, first-hand source. The figures repeated about other large PHP platforms come from sponsored posts, second-hand summaries of conference talks, or vendor documents that are years old, so I left them out.

**What to verify yourself.** Open [w3techs.com/technologies/details/pl-php](https://w3techs.com/technologies/details/pl-php) and compare the current percentage with the one printed above. Then open the technology results of the latest Stack Overflow Developer Survey, and compare PHP with the languages your team already knows.

These numbers do not tell you how fast PHP is, which I cover in [Performance](ch04-performance.md).
