# A - 资料来源

以下按章列出书中用到的每个数字，注明发布方、数据所属日期和网址。“核查”指为本版最后一次查阅该页面的日期。数据如果来自厂商、当事方自报或合成基准测试，条目中会像正文一样写明。正文引用了我没能直接查阅的文件，也会在这里注明。

图表由 `charts/data/` 中的数据文件生成，每份文件里都再次注明了来源。第 3 章和第 4 章使用的 TechEmpower 原始表格以 CSV 格式保存在 `charts/raw/` 中。

## 如何阅读本书

- PHP 发布历史及文中提到的特性：php.net 的发布页面和变更日志，2026 年 9 月 17 日核查。 https://www.php.net/releases/
- PHP 基金会从 2021 年起聘用核心开发者：JetBrains 公告，2021 年 11 月 22 日。 https://blog.jetbrains.com/phpstorm/2021/11/the-php-foundation/

## PHP 用得有多广

- 按服务端语言统计的网站占比（PHP 69.9%、JavaScript 7.5%、Ruby 7.1%、Java 5.4%、Scala 5.0%、ASP.NET 4.2%、Python 1.1%）：W3Techs，2026 年 9 月 17 日的数据。 https://w3techs.com/technologies/overview/programming_language
- 历年 1 月 1 日的占比（PHP 在 2015 年为 80.6%，2025 年为 75.2%，2026 年为 72.4%）：W3Techs 历史趋势，2026 年 9 月 17 日核查。 https://w3techs.com/technologies/history_overview/programming_language/ms/y
- JavaScript 超过 Ruby，成为第二大服务端语言：W3Techs “每日技术事实”，2026 年 7 月 27 日。 https://w3techs.com/
- W3Techs 调查方法（样本超过 2,000 万个网站，每个域名算一个网站，排除重定向域名，每日更新）：2026 年 9 月 17 日核查。 https://w3techs.com/technologies
- WordPress 占全部网站的 40.2%，占 CMS 市场的 58.8%。Joomla 占全部网站的 1.1%，Drupal 占 0.6%，PrestaShop 占 0.5%，TYPO3 占 0.3%。31.5% 的网站未检测到 CMS：W3Techs，2026 年 9 月 17 日。 https://w3techs.com/technologies/overview/content_management
- WooCommerce 占全部网站的 8.0%，占电商系统的 47.7%：W3Techs，2026 年 9 月 17 日。 https://w3techs.com/technologies/details/cm-woocommerce
- Moodle 有 146,634 个注册站点、5.31 亿用户（只统计自愿注册的站点）：stats.moodle.org，2026 年 9 月 17 日核查。 https://stats.moodle.org/
- Nextcloud 有“50 万多台服务器”：Nextcloud 2025 年回顾，2025 年 12 月 11 日。 https://nextcloud.com/blog/nextcloud-2025-wrap-up/
- 有 470,795 个 Drupal 站点上报版本：drupal.org 使用统计，2026 年 9 月 6 日所在周。 https://www.drupal.org/project/usage/drupal
- PrestaShop 有近 25 万个站点，2024 年销售额超过 220 亿欧元（自报）：prestashop.com，2026 年 9 月 17 日核查。 https://prestashop.com/about-us/
- 德国最大的 1,000 家 B2C 网店中有 115 家使用 Shopware（EHI 2025 年研究）：Shopware，2025 年 1 月 10 日。 https://www.shopware.com/en/news/shopware-is-the-market-leader-among-ecommerce-platforms-in-germany/
- Matomo 用于“超过 140 万个网站”：Matomo，2026 年 9 月 1 日。 https://matomo.org/blog/2026/09/matomo-launches-reseller-partner-programme/
- 维基媒体每月页面浏览量为 194 亿次：维基媒体基金会 2023 至 2024 财年经审计的财务报表。 https://upload.wikimedia.org/wikipedia/foundation/f/f6/Wikimedia_Foundation_2024_Audited_Financial_Statements.pdf
- 维基媒体生产环境自 2025 年 11 月 25 日起使用 PHP 8.3：Phabricator T360995，2025 年 12 月 18 日解决。 https://phabricator.wikimedia.org/T360995
- 维基媒体计划在 2026 年底迁到 PHP 8.5：Phabricator T413223，2025 年 12 月 19 日创建。 https://phabricator.wikimedia.org/T413223
- 维基媒体生产环境停止使用 HHVM：Phabricator T176370，2019 年 11 月 23 日解决。 https://phabricator.wikimedia.org/T176370
- 维基媒体边缘节点每秒收到 80 万次请求，共有七座数据中心：维基媒体基金会，2025 年 11 月 26 日。 https://wikimediafoundation.org/news/2025/11/26/how-does-the-wikimedia-foundation-use-donations-to-wikipedia/
- 据 Automattic 介绍，Tumblr 和 WordPress “主要运行在 PHP 上”：automattic.com，2026 年 9 月 17 日核查。 https://automattic.com/work-with-us/tumblr-migration/
- WordPress VIP 每年处理 2.4 万亿次请求，2024 年大选当晚处理 220 亿次（宣传页面，含 CDN）：wpvip.com，2026 年 9 月 17 日核查。 https://wpvip.com/capabilities/performance/
- Etsy 工程师“主要用 PHP 和 JavaScript 编程”：careers.etsy.com，2026 年 9 月 17 日核查。 https://careers.etsy.com/engineering
- Etsy 在 2016 年使用 PHP 7：菲律宾 PHP 大会演讲《部署 PHP 7》，2016 年 10 月 13 日。 https://talks.php.net/ph16
- Mailchimp 的 PHP 任务执行器和单体应用：Mailchimp 开发者博客《计算机才是简单的部分》，未标日期，2026 年 9 月 17 日核查。 https://mailchimp.com/developer/blog/computers-are-the-easy-part/ 我读过 jobs.intuit.com 上 2025 至 2026 年间要求掌握 PHP 的招聘启事，但招聘启事会过期，未能存档。正文依据的是这篇博文。
- Badoo 的三百万行 PHP 代码、数百台服务器和节省的一百万美元：Bumble Tech，2017 年 2 月 7 日。 https://medium.com/bumble-tech/how-badoo-saved-one-million-dollars-switching-to-php7-fcbda94ad3ae
- 欧盟委员会网站使用 Drupal：commission.europa.eu 的生成器元数据声明使用 Drupal 11，2026 年 9 月 17 日核查。770 个在线站点这个数字据与会者转述，来自委员会工作人员于 2026 年 1 月 29 日在 Drupal4Gov EU 上的演讲。网上没有找到幻灯片，也没有委员会出版物证实该数字。 https://drunomics.com/en/blog/drupal4gov-eu-2026-how-drupal-powers-european-governments-247
- 白宫网站使用获 FedRAMP 中等级别授权的 WordPress VIP：wpvip.com，2025 年 3 月。 https://wpvip.com/blog/fedramp-moderate/
- 德国 Government Site Builder 基于 TYPO3，为 80 多个政府机构和 250 个站点提供服务：ITZBund 和 typo3.com，2026 年 9 月 17 日核查。 https://www.itzbund.de/DE/itloesungen/standardloesungen/gsb/gsb.html
- GovCMS 为 115 个机构提供 370 多个站点：govcms.gov.au，2025 年，转引自 PHP 基金会 2026 年 9 月 2 日的文章。 https://thephp.foundation/blog/2026/09/02/digital-sovereignty-is-written-in-php/
- LocalGov Drupal 支撑 77 个地方议会网站：localgovdrupal.org，2026 年 9 月 17 日核查。 https://localgovdrupal.org/
- HHVM 停止支持 PHP：hhvm.com，2018 年 9 月 12 日和 2019 年 2 月 11 日。 https://hhvm.com/blog/2018/09/12/end-of-php-support-future-of-hack.html 和 https://hhvm.com/blog/2019/02/11/hhvm-4.0.0.html
- Slack 使用 Hack，代码约五百万行：Slack Engineering，2020 年 4 月 14 日和 2023 年 2 月 8 日。 https://slack.engineering/hacklang-at-slack-a-better-php/ 和 https://slack.engineering/hakana-taking-hack-seriously/
- Zalando 2010 年用 Java 重写商城：一名前 Zalando 工程师的回忆，2020 年 3 月 3 日。 https://srcco.de/posts/one-decade-in-zalando-tech.html
- Trivago 从 PHP 转向 TypeScript：trivago 技术博客，2022 年 5 月 16 日。 https://tech.trivago.com/post/2022-05-16-warp-a-web-application-rewrite-project
- Dailymotion “逐步减少 PHP 的使用”，新开发工作采用 Go、Java 和 Python：“视频平台高级后端软件工程师”招聘启事，2026 年 9 月 17 日查阅（招聘启事会过期）。 https://jobs.smartrecruiters.com/Dailymotion/744000136260231-senior-backend-software-engineer-video-platform-full-remote-from-france- 早期使用情况见 Symfony 博客，2011 年 2 月 18 日。
- BlaBlaCar “从 PHP/Symfony 技术栈迁往以 Java/JS 为主的技术栈”：“后端软件工程师”招聘启事，2026 年 9 月 17 日查阅（招聘启事会过期）。 https://jobs.smartrecruiters.com/BlaBlaCar/743999670001836-software-engineer-backend 早期使用情况见巴黎 SymfonyCon，2015 年 12 月 4 日。
- 开发者调查数据（职业开发者中 19.1% 使用 PHP，排名第 12）：Stack Overflow 2025 年开发者调查，2025 年 5 至 6 月开展，收到 49,009 份答卷。 https://survey.stackoverflow.co/2025/technology
- JetBrains 调查中，17% 用过 PHP（排名第 13），9% 将其作为主要语言（排名第 9），呈“长期走低”趋势：JetBrains《2025 年开发者生态系统现状》，2025 年 4 至 6 月开展，24,534 人参与。 https://devecosystem-2025.jetbrains.com/
- 58% 的 PHP 开发者没有迁移计划：JetBrains《2025 年 PHP 现状》，2025 年 10 月，1,720 人参与。 https://blog.jetbrains.com/phpstorm/2025/10/state-of-php-2025/
- 按月度贡献者人数计算，PHP 排名第六：GitHub Octoverse 2025，2025 年 10 月 28 日。 https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/
- PHP 与 C# 并列第四：RedMonk 2026 年 1 月语言排名，2026 年 4 月 14 日发布。 https://redmonk.com/sogrady/2026/04/14/language-rankings-1-26/
- PHP 占 1.04%，排名第 14：TIOBE 指数，2026 年 9 月。 https://www.tiobe.com/tiobe-index/

## 运行时

- PHP-FPM 进程模型与配置：php.net 手册，2026 年 9 月 17 日核查。 https://www.php.net/manual/en/install.fpm.php
- OPcache：php.net 手册，2026 年 9 月 17 日核查。 https://www.php.net/manual/en/book.opcache.php
- 预加载数据（两个框架的 Hello World 页面分别提升 30% 和 50%，实际收益“很可能更低”）：wiki.php.net，预加载 RFC，2018 年，以 48 比 0 通过。 https://wiki.php.net/rfc/preload
- JIT “在合成基准测试中的性能约为原来的 3 倍”，“典型应用的性能与 PHP 7.4 相当”：php.net，PHP 8.0 发布公告。 https://www.php.net/releases/8.0/en.php
- 在 WordPress 上测试 JIT，每秒 326 次请求对 315 次：wiki.php.net，JIT RFC，2019 年。 https://wiki.php.net/rfc/jit
- 从 PHP 8.4 起 JIT 默认禁用：php.net，OPcache 配置，`opcache.jit`。 https://www.php.net/manual/en/opcache.configuration.php
- FrankenPHP 自 2025 年 6 月 8 日起托管在 php 组织下：PHP 基金会，2025 年 5 月 15 日和 6 月 8 日。 https://thephp.foundation/blog/2025/05/15/frankenphp/ 和 https://thephp.foundation/blog/2025/06/08/php-30/
- FrankenPHP 的 worker 模式、“设计之初并未考虑长时间运行的进程”、最大请求数设置：frankenphp.dev 文档，2026 年 9 月 17 日核查。 https://frankenphp.dev/docs/worker/
- RoadRunner：roadrunner.dev，2026 年 9 月 17 日核查。 https://roadrunner.dev/
- Swoole 和 OpenSwoole：openswoole.com 和 github.com/swoole/swoole-src，2026 年 9 月 17 日核查。
- 经典模式下的 FrankenPHP 与 PHP-FPM 分别为每秒 18,403 次和 18,478 次请求，p99 为 0.9 毫秒，虚拟机配备 8 个 vCPU：Tideways，2025 年 9 月 23 日（独立于这两个项目）。 https://tideways.com/profiler/blog/testing-if-franken-php-classic-mode-is-faster-and-more-scalable-than-php-fpm
- Symfony 在 PHP-FPM、FrankenPHP 和 Swoole 下的 Fortunes 测试：TechEmpower 第 23 轮，见下一节。
- 空进程开销（堆 2 MB、常驻内存 33 MB、耗时 20 毫秒）：作者于 2026 年 9 月 17 日在 Linux 上用 PHP 8.3.33 实测，测量工具为 `memory_get_usage(true)` 和 `/usr/bin/time -v`。可用 `php -r ''` 复现。
- 维基媒体容器配置（8 个工作进程、500 MB OPcache、768 MB APCu，每个容器 1 至 2 GB）：Phabricator T280497，2021 年。 https://phabricator.wikimedia.org/T280497

## 吞吐量与延迟

- “执行时间往往减半”：Zend（Rogue Wave），白皮书《用 PHP 7 尽量提高性能、降低风险》，2017 年 11 月 9 日。厂商资料，未公开测试方法。 https://www.zend.com/sites/default/files/pdfs/rw-maximize-performance-mitigate-risks-wp-fnl-20171109.pdf
- PHP 5.6.40 至 8.0-dev 的 PHPBench 得分（288,326 至 876,420）：OpenBenchmarking.org，Michael Larabel 提交的结果 2002269-VE-PHPBENCHM24，2020 年 2 月，Core i9-9900KS，Ubuntu 20.04。 https://openbenchmarking.org/result/2002269-VE-PHPBENCHM24
- WordPress 在 PHP 8.2 上每秒处理 146.09 次请求，在 PHP 8.5 上为 148.30 次，“版本迭代很少能让速度大幅提升”：Kinsta，2025 年 12 月 13 日。托管商自测，在 30 个 vCPU 的机器上用 ApacheBench 发起 15 个并发请求，关闭 JIT。 https://kinsta.com/blog/php-benchmarks/
- TechEmpower 第 23 轮：结果日期为 2025 年 2 月 24 日。TechEmpower 对硬件的描述是“ProLiant DL360 Gen10 Plus，英特尔至强金牌 6330（56 核），64 GB，40 Gbps 以太网”。至强金牌 6330 实为 28 核、56 线程。结果页由 JavaScript 渲染，2026 年 9 月 17 日用无头浏览器读取，以 CSV 格式保存在 `charts/raw/` 中。 https://www.techempower.com/benchmarks/#hw=ph&test=fortune&section=data-r23 本轮公告： https://www.techempower.com/blog/2025/03/17/framework-benchmarks-round-23/
- TechEmpower 仓库已归档：github.com/TechEmpower/FrameworkBenchmarks，状态为已归档，最后一次推送于 2026 年 3 月 24 日。2026 年 9 月 17 日通过 GitHub API 读取。
- 维基媒体延迟目标（GET 中位数 50 毫秒、p99 为 200 毫秒，POST 的 p99 为 500 毫秒）：维基媒体《后端性能实践》，最后编辑于 2026 年 6 月 27 日。 https://wikitech.wikimedia.org/wiki/MediaWiki_Engineering/Guides/Backend_performance_practices
- 维基媒体公开延迟看板：Grafana 的“Backend Pageview Timing”。正文引用的中位数约 170 毫秒，读取时间为 2026 年 9 月 17 日 UTC 10:25 左右，统计的是一小时内到达应用服务器的请求。 https://grafana.wikimedia.org/d/QLtC93rMz/backend-pageview-timing
- N 体模拟各语言最快单线程实现的实际耗时（Rust 2.19 秒、使用原生 AOT 的 C# 3.13 秒、使用原生镜像的 Java 6.02 秒、Go 6.39 秒、Node.js 8.55 秒、Ruby 166.67 秒、PHP 204.10 秒、Python 360 秒），谱范数测试（PHP 实际耗时 18.29 秒、CPU 时间 72.34 秒，Python 90.37 秒、Ruby 56.52 秒、Node.js 1.60 秒）：The Computer Language Benchmarks Game，2026 年 9 月 17 日核查。 https://benchmarksgame-team.pages.debian.net/benchmarksgame/performance/nbody.html 和 https://benchmarksgame-team.pages.debian.net/benchmarksgame/performance/spectralnorm.html
- Benchmarks Game 使用的 PHP 命令行（PHP 8.4.1，`opcache.jit_buffer_size=64M`，未设置 `opcache.jit`）：N 体模拟 PHP 第 3 号程序页面。 https://benchmarksgame-team.pages.debian.net/benchmarksgame/program/nbody-php-3.html
- 开启 JIT 后 Mandelbrot 测试的性能为原来的四倍：wiki.php.net，JIT RFC，2019 年。 https://wiki.php.net/rfc/jit

## 并发

- 纤程：“所有纤程都在同一个线程内”，“阻塞代码……仍会阻塞整个进程”。来源为 wiki.php.net 的纤程 RFC，2021 年 3 月以 50 比 14 通过。 https://wiki.php.net/rfc/fibers
- AMPHP、ReactPHP：amphp.org 和 reactphp.org，2026 年 9 月 17 日核查。
- TechEmpower 第 23 轮纯文本测试数据：见上一节，原始表格在 `charts/raw/techempower-r23-plaintext.csv` 中。
- “在 PHP 引擎中支持并发”（Concurrency Support in the PHP Engine）这份 RFC 尚在讨论：wiki.php.net 的 RFC 索引，2026 年 9 月 17 日核查。 https://wiki.php.net/rfc 早先的“PHP True Async” RFC 状态为已撤销，最后编辑于 2026 年 7 月 22 日。 https://wiki.php.net/rfc/true_async

## 2026 年的 PHP 语言

- 各项特性及其版本：php.net 的发布页面和 polyglot 一书写作指南中的事实清单，两者均已对照 php.net 核实。示例于 2026 年 9 月 17 日使用官方 Docker 镜像在 PHP 8.5 下运行过。

## 生态系统

- Packagist 有 468,099 个包、580 万个版本，自 2012 年起累计安装 1,996 亿次。按月统计的安装数据（2016 年 20 亿次，2025 年 360 亿次，2025 年 8 月 25.8 亿次，2026 年 8 月 49.3 亿次）：packagist.org/statistics，2026 年 9 月 17 日查阅。 https://packagist.org/statistics
- 2022 年 8 月 16 日发布的 Composer 2.4.0 引入 `composer audit`：getcomposer.org 变更日志。 https://getcomposer.org/changelog/2.4.0 文档： https://getcomposer.org/doc/03-cli.md#audit
- 共享数据库中有 1,649 条安全公告：github.com/FriendsOfPHP/security-advisories，2026 年 9 月 17 日统计。
- PIE 1.5 由 Sovereign Tech Agency 资助：PHP 基金会 2026 年第二季度报告，2026 年 7 月 21 日。 https://thephp.foundation/blog/2026/07/21/quarterly-report-q2-2026/
- 基于 Symfony 组件构建的项目（自行申报）：symfony.com/projects，2026 年 9 月 17 日核查。 https://symfony.com/projects
- PHP 开发者中，64% 使用 Laravel，25% 使用 WordPress，23% 使用 Symfony。使用 PHPUnit 的占 50%，PHPStan 占 36%，PHP-CS-Fixer 占 30%，Pest 占 17%。32% 不写测试，42% 不使用代码质量工具：JetBrains《2025 年 PHP 现状》，2025 年 10 月。 https://blog.jetbrains.com/phpstorm/2025/10/state-of-php-2025/
- 14 项获采纳的 PSR、PER Coding Style 3.1：php-fig.org，2026 年 9 月 17 日核查。 https://www.php-fig.org/psr/ 和 https://www.php-fig.org/per/coding-style/
- 2012 年 4 月起对发布标签签名：php.net 的 GPG 密钥页面。 https://www.php.net/gpg-keys.php

## 决策机制与可持续性

- RFC 流程与表决（三分之二多数、讨论两周、投票两周、投票资格）：wiki.php.net 的《如何创建 RFC》和《投票》。 https://wiki.php.net/rfc/howto 和 https://wiki.php.net/rfc/voting
- 未通过的 RFC：可空交集类型（Nullable Intersection Types，12 比 26，2021 年 8 月） https://wiki.php.net/rfc/nullable_intersection_types ；短闭包 2.0（Short Closures 2.0，27 比 16，未通过，2022 年 7 月） https://wiki.php.net/rfc/auto-capture-closure ；不对称属性可见性第一版（Asymmetric Visibility v1，14 比 12，2023 年 1 月） https://wiki.php.net/rfc/asymmetric-visibility 和第二版（Asymmetric Visibility v2，24 比 7，2024 年 8 月） https://wiki.php.net/rfc/asymmetric-visibility-v2 ；嵌套类（Nested Classes，2 比 20，2025 年 5 月） https://wiki.php.net/rfc/short-and-inner-classes
- 各版本 RFC 数量（截至 2026 年 9 月，8.4 有 31 份，8.5 有 19 份，8.6 有 29 份）：php.watch 的 RFC 索引，二手资料。 https://php.watch/rfcs
- 各版本发布日期：php.net 发布存档和变更日志，2026 年 9 月 17 日核查。 https://www.php.net/releases/ 和 https://www.php.net/ChangeLog-8.php
- 支持政策与当前支持期限：php.net 的受支持版本和已停止支持版本页面，2026 年 9 月 17 日核查。 https://www.php.net/supported-versions.php 和 https://www.php.net/eol.php
- 发布周期调整（延长安全支持期，截止日统一为 12 月 31 日，表决结果分别为 31 比 0 和 33 比 0）：wiki.php.net 的 RFC，2024 年 4 月通过。 https://wiki.php.net/rfc/release_cycle_update
- PHP 8.6 日程（2026 年 11 月 19 日正式发布，2026 年 9 月 22 日冻结功能）：wiki.php.net 的 PHP 8.6 发布日程。 https://wiki.php.net/todo/php86
- php-src 活跃度（截至 2026 年 9 月 17 日的十二个月内，master 分支有 171 位作者的 5,316 次提交，仓库共有 1,644 名贡献者）：2026 年 9 月 17 日，用 `git log` 在 github.com/php/php-src 的本地克隆上统计，并使用 GitHub 贡献者 API。
- PHP 基金会成立（2021 年 11 月 22 日、十家创始成员、促使各方成立基金会的那次人员变动）：JetBrains，2021 年 11 月 22 日，以及 thephp.foundation。 https://blog.jetbrains.com/phpstorm/2021/11/the-php-foundation/ 和 https://thephp.foundation/
- 透明度报告：2022 年（2022 年 11 月 22 日） https://thephp.foundation/blog/2022/11/22/transparency-and-impact-report-2022/ ；2023 年（2024 年 2 月 26 日） https://thephp.foundation/blog/2024/02/26/transparency-and-impact-report-2023/ ；2024 年（2025 年 3 月 31 日） https://thephp.foundation/blog/2025/03/31/transparency-and-impact-report-2024/ ；2025 年（2026 年 5 月 27 日） https://thephp.foundation/blog/2026/05/27/impact-and-transparency-report-2025/
- 组织架构（十三名工程师、一名执行董事、十人董事会）：thephp.foundation/structure，2026 年 9 月 17 日核查。 https://thephp.foundation/structure/
- 各赞助方历年捐款累计额（Automattic 762,500 美元、JetBrains 476,670 美元，全部赞助方共计 3,368,941 美元）：opencollective.com/phpfoundation，2026 年 9 月 17 日查阅。 https://opencollective.com/phpfoundation
- Sovereign Tech Agency 拨款（2023 年 205,000 欧元，2025 年 223,680 欧元）：sovereign.tech。 https://www.sovereign.tech/tech/php 和 https://www.sovereign.tech/tech/php-2025
- Alpha-Omega 拨款及生态系统安全团队：PHP 基金会，2026 年 5 月 18 日。 https://thephp.foundation/blog/2026/05/18/announcing-ecosystem-security-team/
- 安全政策与分级：github.com/php/php-src 的安全政策和 github.com/php/policies。 https://github.com/php/php-src/security/policy 和 https://github.com/php/policies/blob/main/security-classification.rst
- 外部审计结果（27 个问题，17 个涉及安全，3 个高危）：PHP 基金会，2025 年 4 月 10 日。 https://thephp.foundation/blog/2025/04/10/php-core-security-audit-results/
- 按公布年份统计的 CVE 数量（8、7、18、13、14）：NVD API，产品为 `cpe:2.3:a:php:php`，2026 年 9 月 17 日查询。 https://nvd.nist.gov/ GitHub 上 php-src 的安全公告： https://github.com/php/php-src/security/advisories

## 选用 PHP 的成本

- Stack Overflow 2025 年调查的使用率（职业开发者中，JavaScript 68.8%、Python 54.8%、TypeScript 48.8%、C# 29.9%、Java 29.6%、PHP 19.1%、Go 17.4%、Rust 14.5%、Ruby 6.9%）及希望继续使用的比例（“admired”，Rust 72.4%、TypeScript 58.0%、Go 56.5%、Python 56.4%、C# 55.8%、JavaScript 46.8%、Ruby 44.3%、Java 41.8%、PHP 38.9%）：Stack Overflow 2025 年开发者调查。 https://survey.stackoverflow.co/2025/technology
- 按语言统计的薪资中位数（PHP 为 49,586 美元，在五十门语言中排倒数第二）：Stack Overflow 2024 年开发者调查，“薪资最高的技术”。 https://survey.stackoverflow.co/2024/technology#top-paying-technologies
- 截至 2026 年 9 月 17 日的六个月里，英国有 613 则长期职位招聘启事提到 PHP，一年前为 404 则，薪资中位数为 48,676 英镑：英国招聘信息聚合网站 IT Jobs Watch，二手资料。 https://www.itjobswatch.co.uk/jobs/uk/php.do
- Badoo 节省一百万美元：Bumble Tech，2017 年 2 月 7 日，见“PHP 用得有多广”。
- 维基媒体升级节奏：从 PHP 7.4 升到 8.1 的消息于 2025 年 3 月 17 日在 wikitech-l 上公布，当月完成。8.1 升到 8.3 于 2025 年 11 月 25 日完成（Phabricator T360995）。升到 8.5 计划在 2026 年底进行（Phabricator T413223）。
- 不同群体使用的 PHP 版本：Packagist 的 php-statistics，2026 年 8 月 https://packagist.org/php-statistics ；wordpress.org 统计 API，2026 年 9 月 17 日查阅 https://api.wordpress.org/stats/php/1.0/ ；W3Techs 的 PHP 版本统计，2026 年 9 月 17 日 https://w3techs.com/technologies/details/pl-php
- PHP 7.4（2022 年 11 月 28 日）和 PHP 5.6（2018 年 12 月 31 日）结束安全支持：php.net 已停止支持版本页面。 https://www.php.net/eol.php

## 哪些场合不适合用 PHP

- 所有数字均引自前面各章，来源相同。

## 未采信的数据及原因

以下是一些流传甚广的 PHP 相关说法。我没有采用，或因找不到一手来源，或因一手来源与说法相矛盾。

- “Spotify 用 Symfony 每秒处理 60 万次请求”：这是多家服务商博客反复引用的全球流量数字，唯一的一手来源是 2015 年一场关于 spotify.com 网站的演讲。
- “Etsy 在 2019 年或 2020 年从 HHVM 迁回 PHP 7”：Etsy 在 2016 年就已使用 PHP 7，只有 API 集群用过 HHVM。
- “OpenAI、Apple、Nike 和 NASA 都在使用 Laravel”：laravel.com 上有这个说法，但没有逐家给出来源。
- “Adobe Commerce 在 2024 年黑色星期五当天处理了 62 亿美元的交易”：只在第三方聚合网站上找到这个数字。Adobe 自己公布的是 Adobe Analytics 监测到的全美电商交易数据。
- “梅赛德斯-奔驰赞助 PHP 基金会”：基金会的赞助方名单上没有它。
- “PHP 8 的速度是 PHP 7 的三倍”：这个数字来自 JIT RFC，针对的是合成基准测试。同一页面也说，典型应用的性能与 PHP 7.4 相当。
- Vimeo 的“一百万行 PHP 代码”（2020 年 12 月）：文章已下线。我只保留了 Psalm 起源于 Vimeo 这一说法。
- 关于全球 PHP 开发者人数的任何数字：能找到的最后一个一手数字是 2021 年第三季度的 730 万人（SlashData），更新的数据都没能追溯到一手来源页面。
