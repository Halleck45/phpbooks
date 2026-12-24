# 生态系统

没人会只选一门语言。它的库、工具和惯例，你也一并接手了。你想知道的是，比起其他地方的 npm、pip 或 Maven 能给你的东西，PHP 这套生态经得起比较吗？**PHP 有一个包管理器、一个公共包仓库和一个专门发布互操作标准、不做产品的组织。每类工具至少有两种成熟的选择，PHP 语言本身不为其中任何一种背书。** 规模和活跃度可以衡量，数字就在下文。至于质量，我只能告诉你去哪里看。

## Composer 和 Packagist

PHP 只有一个依赖管理器，就是 Composer。它读取 `composer.json`，根据语义化版本约束解析版本，写入 `composer.lock`，锁定每一项传递依赖的版本，再按 PSR-4 标准生成将类名映射到文件的自动加载器。默认包仓库 Packagist 在 2026 年 9 月 17 日收录了 468,099 个包，共 580 万个版本。自 2012 年 4 月以来，累计记录了 1,996 亿次包安装。

{{#include charts/ch06-packagist-installs.svg}}

通过 Composer 安装包的次数从 2016 年的 20 亿次增加到 2025 年的 360 亿次。仅 2026 年 8 月就有 49 亿次，比 2025 年 8 月多 91%。这是观察活跃度的一个信号，但要留意统计口径。Composer 每安装一个包并向仓库上报，就算一次。因此，持续集成流水线和容器镜像构建占了很大一部分，具体比例未知。这条曲线说明 PHP 项目的构建、测试和部署越来越频繁。它统计不了项目数，也不能拿两个仓库的包数量直接比较，因为各个生态对“包”的定义不同。

从 2022 年 8 月发布的 Composer 2.4 起，`composer audit` 会逐一检查已安装的包，对照的是 Packagist 通过 API 提供的安全公告。发现已知漏洞、已停止维护的包或被标记为恶意软件的包时，构建就会失败。公告来自 PHP 生态共用的数据库，2026 年 9 月其中有 1,649 条。Composer 从来不负责安装用 C 写的扩展。2025 至 2026 年间，这些扩展有了自己的安装工具 PIE，全称 PHP Installer for Extensions，由公共拨款资助，托管在 php 组织下。

<img src="images/ch06-conveyor.png" alt="传送带把贴有标签的木箱送到工作台，一头大象用箱子里的零件组装机器。墙上的写字板列着每个木箱，清单旁画了一把小挂锁。另一头大象对照清单逐一核对送来的木箱，核对过才让它们到达工作台" width="560">

## 框架与平台

仍在积极开发的全栈框架有 CakePHP、Laminas、Laravel、Symfony 和 Yii，微框架有 Mezzio 和 Slim，内容平台有 Drupal、Joomla、TYPO3 和 WordPress，电商平台有 Adobe Commerce 及其开源版 Magento Open Source、PrestaShop、Shopware、Sylius 和 WooCommerce。各组都按字母排序，我不推荐其中任何一个。

它们之间的关系有据可查。Symfony 公布了基于其组件构建的项目名单，其中有 Drupal、Joomla、TYPO3、Magento、PrestaShop、Shopware 和 Sylius，甚至还有 Composer 本身。除了 WordPress，在 [PHP 用得有多广](ch01-footprint.md)提到的大多数平台底层，你都会碰到 Symfony 或 Laravel 的组件。因此，PHP 生态并不像这一长串名字看上去那么分散。使用情况的数据来自一项允许多选的调查。在把 PHP 列为主要语言的开发者中，64% 表示使用 Laravel，25% 使用 WordPress，23% 使用 Symfony。样本偏向调查厂商自己的客户，请把这些数字看作受访者的回答，别当成我认可的排名。

## 工具

每类工具都至少有两种仍在维护的选择。怎么选，最好是各花一个下午试试。做测试有 Pest 和 PHPUnit。做静态分析有 PHPStan 和 Psalm，两者都能读懂表达能力比语言本身更强的文档注释类型语法，能检查引擎无法检查的泛型、形状类型和条件类型。检查代码风格有 PHP-CS-Fixer 和 PHP_CodeSniffer，都能落实 PER Coding Style 规范。编辑代码有 PhpStorm 和装了 PHP 扩展的 VS Code，两者都有语言服务器。对外提供服务有 FrankenPHP、放在 Web 服务器后面的 PHP-FPM 和 RoadRunner。另有两款工具各有专门的用途。调试器 Xdebug 也能做性能分析，Rector 则能用新语法改写代码，大型代码库升级 PHP 版本时就靠它。

这些工具实际上用了多少，又是另一回事。这方面的调查数字是本章里最不好看的。

{{#include charts/ch06-tooling-adoption.svg}}

JetBrains 样本中，一半的 PHP 开发者使用 PHPUnit，三分之一使用 PHPStan，还有三分之一完全不写测试。42% 的人没有定期使用任何代码质量工具。这是否比其他生态更糟，调查没说，我也不猜。工具是现成的，用不用取决于团队，跟语言无关。

## 标准

一个库只要把日志记录器的类型声明为 `Psr\Log\LoggerInterface`，就能在任何框架下工作。这正是 PHP 框架互操作组（PHP-FIG）成立的目的。它发布标准，让不同作者写的库能配合使用。截至 2026 年 9 月，已有 14 项 PHP 标准建议（PSR）获采纳，涵盖自动加载（PSR-4）、日志（PSR-3）、HTTP 消息和处理器（PSR-7、15、17）、缓存（PSR-6、16）、容器（PSR-11）、事件（PSR-14）和时钟（PSR-20）。此外，取代 PSR-12 成为编码标准的 PER Coding Style 已到 3.1 版。

最后还要看语言本身如何分发。从 2012 年起，php.net 就提供由发布负责人签名的源码压缩包及校验和。官方 Docker 镜像 `php:8.5-cli` 和 `php:8.5-fpm` 跟进每次发布。主流 Linux 发行版则自行打包、打补丁，选用的版本未必还在 php.net 的支持期内。

> 局限在于，PHP 生态以 Web 为中心。在 HTTP、模板、ORM、队列、支付和内容管理方面，积累都很深。换到数值计算、机器学习、数据流水线、桌面和移动应用，可用的包就少得多，社区也小得多。如果你的产品有这些需求，相应部分就得用别的语言来做。[哪些场合不适合用 PHP](ch09-wrong-choice.md) 会详细讨论。

## 你可以自己核实什么

任选一个框架，用它的项目骨架运行 `composer create-project`，再运行 `composer audit`，读一读生成的锁文件。十分钟就能把整条供应链看个遍。然后去 Packagist 搜一搜你的项目离不了的三个库，看看上次发布是什么时候，还有多少问题没关闭。这样查一遍，比看包的总数更有用。

所有这些东西底下都有一个解释器。谁来维护它，值得单独谈谈。
