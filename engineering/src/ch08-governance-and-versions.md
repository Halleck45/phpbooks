# Governance and Versions

**Changes to the PHP language need a two-thirds majority in a public vote, a new version comes out every year with four years of support, and several organizations fund the maintenance through a foundation.** This chapter covers each of the three, then compares the release schedule with the versions that people use in production.

## The release schedule

The PHP project publishes one feature release per year, in late November. Each version receives bug fixes and security fixes for two years, then only security fixes for two more years.

| Version | Released | Active support ends | Security support ends |
|---|---|---|---|
| PHP 8.2 | 8 Dec 2022 | 31 Dec 2024 | 31 Dec 2026 |
| PHP 8.3 | 23 Nov 2023 | 31 Dec 2025 | 31 Dec 2027 |
| PHP 8.4 | 21 Nov 2024 | 31 Dec 2026 | 31 Dec 2028 |
| PHP 8.5 | 20 Nov 2025 | 31 Dec 2027 | 31 Dec 2029 |

Find your version in this table. After the last date, you no longer receive fixes from the PHP project, even for a newly discovered vulnerability.

<div class="chart">

{{#include charts/ch08-versions.svg}}

</div>

## How the language changes

To change the language, someone writes a proposal, called an RFC, on a public wiki. After a discussion, there is a vote, and the proposal needs a two-thirds majority. This makes it harder to pass a change that breaks existing code. It also means that a proposal supported by more than half of the voters can fail, and that the language changes more slowly than if one person decided.

<img src="images/ch08-governance.png" alt="A village hall where an elephant at a lectern stands beside a ballot box and most of the elephants in the audience raise a hand; on the wall, a yearly calendar with one month circled above four shelves of boxes, the lowest one dusty." width="560">

## Who funds the work

The PHP Foundation was created in November 2021. Until then, PHP depended on a small number of contributors, whose employers paid for their time and could stop at any moment. Several technology companies and open-source organizations now contribute to the Foundation, and you can see their contributions on a public ledger.

This money pays for reviewing and merging RFCs, handling security reports, and preparing the yearly releases. Security reports about PHP itself follow their own process, separate from the public RFC discussions, because they have to be handled quickly and in private at first. I did not find a dated, first-hand count of the vulnerabilities handled recently, so I do not give one.

With a language controlled by one company, that company can make decisions faster, but you depend on its continued interest. With PHP, decisions take longer, and you do not depend on a single sponsor.

## The versions in production

Many PHP websites run an old version. As of 2026-09-17, W3Techs found 64.1 percent of them on PHP 8.x, and 28.1 percent on 7.x, whose last version stopped receiving security fixes in November 2022. Another 7.8 percent were on PHP 5.x, unsupported since 2018 or 2019, and 0.1 percent on PHP 4.

These websites could have been upgraded, and their owners did not do it. Do not mix these figures with the ones in [Who Maintains It](ch06-who-maintains-it.md), where developers say which versions they use at work.

> **The limit.** The release schedule only protects you if you upgrade. More than a third of PHP websites run a version that no longer receives any fix. If you are about to take over one of them, read [Where PHP Is the Wrong Choice](ch09-wrong-choice.md).

**What to verify yourself.** Open [php.net/supported-versions.php](https://php.net/supported-versions.php) and find the version you run or plan to run. Then open [w3techs.com/technologies/details/pl-php](https://w3techs.com/technologies/details/pl-php) and compare the current split between versions with the one printed here.

In [Where PHP Is the Wrong Choice](ch09-wrong-choice.md), I cover the cases where you should choose another language.
