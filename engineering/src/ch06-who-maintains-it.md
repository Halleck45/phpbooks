# Who Maintains It

**Most PHP developers who answered a 2025 survey have at least three years of experience and plan to stay with PHP, but about a third of them do not write automated tests.** When you evaluate a team or an application, you therefore need to look at how they work, and not only at the language they use.

## What PHP developers report

JetBrains published "The State of PHP 2025" from its State of Developer Ecosystem survey, run between April and June 2025. Of the 24,534 developers surveyed, 1,720 answered about PHP. JetBrains warns that the results may be skewed toward users of its own products. Eighty-eight percent of these PHP developers report three or more years of experience. Fifty-eight percent do not plan to leave PHP in the next year. Those who do plan to leave most often name Go and Python.

<div class="chart">

{{#include charts/ch06-practices.svg}}

</div>

Half of the respondents use PHPUnit, and seventeen percent use Pest, another testing framework. Thirty-six percent use PHPStan, nine points more than the year before. However, thirty-two percent report no automated testing, and forty-two percent no static analysis.

If you are reviewing a specific codebase, for an acquisition or a vendor contract, ask to see its tests and its static analysis configuration. The usual tools are PHP-CS-Fixer and PHP_CodeSniffer for code style, PHPStan and Psalm for static analysis, and Pest and PHPUnit for tests. If you find none of them, plan time and budget to add them.

## Versions in daily use

In the same survey, where developers could choose several versions, 89 percent work with PHP 8.x, 33 percent with 7.x, and 8 percent with PHP 5.6 or older. These numbers describe what developers use at work. For the versions running on public websites, from a different source, see [Governance and Versions](ch08-governance-and-versions.md).

## Hiring locally

You may need to know whether you can hire PHP developers near you, without remote work or relocation. I did not find a primary source with a breakdown by country, so I cannot give you a figure. PHP has been taught in universities, bootcamps, and vocational courses for two decades, so you can expect to find junior and mid-level developers in most markets. Check your own market before you commit to a hiring plan.

<img src="images/ch06-maintains.png" alt="A workshop with six benches, an elephant at each: four benches are tidy with a checklist pinned above and a small test rig, two are cluttered with no checklist; a person with a clipboard inspects the benches rather than the workers." width="560">

## Who maintains the language

PHP itself is maintained by many contributors to the php-src project, with the governance process described in [Governance and Versions](ch08-governance-and-versions.md). No single vendor owns it, so no company can end its maintenance alone, through an acquisition, layoffs, or a change of strategy.

## Setting up a project

On a PHP project, a new developer usually starts by running Composer, the dependency manager described in [Cost](ch07-cost.md). Composer reads a lockfile with the exact version of every dependency, so the new developer gets the same packages as the rest of the team. `npm` does the same for Node.js, and `cargo` for Rust.

> **The limit.** I cannot give you a sourced comparison of salaries or job demand between PHP and other languages. Stack Overflow and JetBrains publish these results as interactive charts, from which I could not extract precise figures. There is also a widely repeated estimate of the number of PHP developers in the world, but it is too old to use here.

**What to verify yourself.** Read the latest JetBrains State of Developer Ecosystem survey, and check whether JetBrains still includes the warning about its respondents. Then open github.com/php/php-src, and look at how often people commit and how many different contributors there are.

[Cost](ch07-cost.md) covers what you pay to run a PHP application.
