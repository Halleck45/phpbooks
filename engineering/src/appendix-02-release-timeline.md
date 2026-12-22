# Appendix B: Release Timeline

The PHP project publishes one feature release per year, in late November. Each version receives bug fixes and security fixes for two years, then only security fixes for two more years. This is the same table as in [Governance and Versions](ch08-governance-and-versions.md).

| Version | Released | Active support ends | Security support ends |
|---|---|---|---|
| PHP 8.2 | 8 Dec 2022 | 31 Dec 2024 | 31 Dec 2026 |
| PHP 8.3 | 23 Nov 2023 | 31 Dec 2025 | 31 Dec 2027 |
| PHP 8.4 | 21 Nov 2024 | 31 Dec 2026 | 31 Dec 2028 |
| PHP 8.5 | 20 Nov 2025 | 31 Dec 2027 | 31 Dec 2029 |

Source: [php.net/supported-versions.php](https://php.net/supported-versions.php), checked 2026-09-17. Check this page again before making a decision that depends on an exact date.

## Active support and security support

During active support, a version receives bug fixes and security fixes. During security support, it only receives fixes for vulnerabilities. After that, it receives nothing, even if someone discovers a new vulnerability.

## Versions in production

As of 2026-09-17, W3Techs found 64.1 percent of PHP websites on PHP 8.x, 28.1 percent on 7.x, whose last version stopped receiving security fixes in November 2022, and 7.8 percent on PHP 5.x, unsupported since 2018 or 2019. For your own applications, or a vendor's, check the version on each server.

## PHP 8.6

PHP 8.6 had not been released as of September 2026, so I do not give a date for it. From that version, PHP License version 4 will replace version 3.01, as explained in [Cost](ch07-cost.md).
