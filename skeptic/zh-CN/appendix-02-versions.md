# B - PHP 版本一览，2015 至 2026 年

下面分版本列出发布日期、支持期限和主要变化。日期来自 php.net。常规支持期内既修复一般缺陷，也修复安全漏洞，安全支持期内只修复安全漏洞。自 2024 年投票通过发布周期调整方案以来，两段支持期都在各自最后一年的 12 月 31 日结束。

| 版本 | 发布日期 | 常规支持截止日期 | 安全支持截止日期 |
|---|---|---|---|
| PHP 5.6 | 2014 年 8 月 28 日 | 2017 年 1 月 19 日 | 2018 年 12 月 31 日 |
| PHP 7.0 | 2015 年 12 月 3 日 | 2017 年 12 月 3 日 | 2019 年 1 月 10 日 |
| PHP 7.1 | 2016 年 12 月 1 日 | 2018 年 12 月 1 日 | 2019 年 12 月 1 日 |
| PHP 7.2 | 2017 年 11 月 30 日 | 2019 年 11 月 30 日 | 2020 年 11 月 30 日 |
| PHP 7.3 | 2018 年 12 月 6 日 | 2020 年 12 月 6 日 | 2021 年 12 月 6 日 |
| PHP 7.4 | 2019 年 11 月 28 日 | 2021 年 11 月 28 日 | 2022 年 11 月 28 日 |
| PHP 8.0 | 2020 年 11 月 26 日 | 2022 年 11 月 26 日 | 2023 年 11 月 26 日 |
| PHP 8.1 | 2021 年 11 月 25 日 | 2023 年 11 月 25 日 | 2025 年 12 月 31 日 |
| PHP 8.2 | 2022 年 12 月 8 日 | 2024 年 12 月 31 日 | 2026 年 12 月 31 日 |
| PHP 8.3 | 2023 年 11 月 23 日 | 2025 年 12 月 31 日 | 2027 年 12 月 31 日 |
| PHP 8.4 | 2024 年 11 月 21 日 | 2026 年 12 月 31 日 | 2028 年 12 月 31 日 |
| PHP 8.5 | 2025 年 11 月 20 日 | 2027 年 12 月 31 日 | 2029 年 12 月 31 日 |

这张表里值得记住的规律是，连续十一年，每年都在 11 月 20 日到 12 月 8 日之间发布一个版本。下一版的日程会提前几个月在 wiki.php.net 公布，包括冻结功能和发布候选版本的日期。

## PHP 7.0，2015 年 12 月

- 换用新引擎，内存用量大幅减少。就解释器自身承担的工作而言，速度约为 PHP 5.6 的两倍。厂商的说法、独立的合成测试结果及各自的局限，见[吞吐量与延迟](ch03-throughput-and-latency.md)。
- 参数的标量类型声明（`int`、`float`、`string`、`bool`）和返回类型声明。
- `declare(strict_types=1)`。
- 空合并运算符 `??`、太空船运算符 `<=>`。
- 匿名类。
- 引擎错误改为抛出异常（`Error` 类层次结构），因此可以捕获致命错误。
- 移除 `mysql_*` 函数、`ereg_*` 函数和 PHP 4 风格的构造函数。

## PHP 7.1 至 7.4，2016 至 2019 年

- 7.1：可空类型（`?int`）、`void` 返回类型、`iterable`、类常量可见性。
- 7.2：`object` 类型、Argon2 密码哈希，核心纳入 Libsodium。
- 7.3：更灵活的 heredoc 语法、`is_countable()`，JSON 错误可抛出异常。
- 7.4：类型化属性、箭头函数（`fn`）、OPcache 预加载、外部函数接口（FFI）、`??=` 运算符、返回类型协变和参数类型逆变。

## PHP 8.0，2020 年 11 月

- 命名参数：`str_pad(string: 'a', length: 3)`。
- 注解：`#[Route('/home')]` 这样的结构化元数据可通过反射读取。
- 构造器属性提升：`public function __construct(private int $x) {}`。
- 联合类型：`int|string $id`。
- `match` 表达式：严格比较，分支不贯穿，必须穷尽所有情况。
- 空安全运算符：`$user?->address?->city`。
- `mixed` 和 `static` 可用作类型。
- `throw` 可用作表达式。
- `str_contains()`、`str_starts_with()`、`str_ends_with()`。
- `Stringable` 接口、`WeakMap`。
- OPcache 内置即时编译器。
- 字符串与数字的比较更合理：`0 == 'foo'` 的结果为 `false`。
- 内部函数改为抛出 `TypeError` 和 `ValueError`，不再发出警告后返回 `null` 或 `false`。

## PHP 8.1，2021 年 11 月

- 纯枚举和回退枚举。
- `readonly` 属性。
- 一级可调用语法：`strlen(...)`。
- 纤程：有栈协程，是构建异步库的基础。
- 初始化器中可使用 `new`。
- 纯交集类型：`Countable&Traversable`。
- `never` 返回类型、`final` 类常量、`array_is_list()`、显式八进制表示法。

## PHP 8.2，2022 年 12 月

- `readonly` 类。
- 析取范式类型：`(A&B)|null`。
- 可独立使用的 `true`、`false` 和 `null` 类型。
- 动态属性被弃用，类可通过 `#[\AllowDynamicProperties]` 重新允许动态属性。
- 用 `#[\SensitiveParameter]` 在调用栈跟踪信息中隐藏参数值。
- trait 中可声明常量，新增 `Random\Randomizer`。

## PHP 8.3，2023 年 11 月

- 类型化类常量。
- `#[\Override]` 注解：引擎检查父类中是否存在相应方法。
- `json_validate()`。
- 动态读取类常量：`Foo::{$name}`。
- `readonly` 属性可在 `__clone()` 内重新初始化。

## PHP 8.4，2024 年 11 月

- 属性挂钩：直接在属性上声明 `get` 和 `set` 逻辑。
- 不对称属性可见性：`public private(set) int $x`。
- `new Foo()->bar()` 无须在实例化表达式外加括号。
- 通过反射创建延迟对象（`newLazyGhost()`、`newLazyProxy()`）。
- `#[\Deprecated]` 注解。
- `array_find()`、`array_find_key()`、`array_any()`、`array_all()`。
- `mb_trim()` 及相关函数、`mb_ucfirst()`、`mb_lcfirst()`。
- 带 HTML5 解析器的新 DOM 扩展（`Dom\HTMLDocument`）。
- BCMath 对象 API（`BcMath\Number`）、PDO 驱动子类（`Pdo\Sqlite`、`Pdo\Mysql`、`Pdo\Pgsql`）。
- 弃用隐式可空的参数类型。

## PHP 8.5，2025 年 11 月

- 管道运算符：`$value |> trim(...) |> strtoupper(...)`。
- 用 `clone` 克隆时可更新属性：`clone($obj, ['prop' => $value])`。
- `#[\NoDiscard]` 注解，明确要忽略返回值时可用 `(void)` 转换抑制提示。
- `array_first()`、`array_last()`。
- 常量表达式（注解参数、默认值、常量）中可使用闭包和一级可调用语法。
- 常量可添加注解。
- 新增 `uri` 扩展（`Uri\Rfc3986\Uri`、`Uri\WhatWg\Url`）。
- 致命错误包含回溯信息。
- `get_error_handler()`、`get_exception_handler()`。
- 弃用通过反引号执行 shell 命令的运算符。
