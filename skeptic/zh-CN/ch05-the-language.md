# 2026 年的 PHP 语言

你愿意用这门语言写上几年代码吗？没有哪项基准测试能替你回答，得自己读代码。**今天的 PHP 是一门面向对象、带垃圾回收的语言，引擎在运行时对函数和属性边界上的类型声明做强制检查。它有枚举、不可变性、闭包、注解，也有包管理器。** 看一个例子就够你判断了。2022 年以后新增的语法都会标明引入它的版本，方便你判断手头的项目能用哪些。

## 一个完整的例子

```php
<?php
declare(strict_types=1);

enum Status: string
{
    case Draft = 'draft';
    case Published = 'published';
    case Archived = 'archived';

    public function isVisible(): bool
    {
        return $this === self::Published;
    }
}

final readonly class Article
{
    public function __construct(
        public string $title,
        public Status $status,
        public ?\DateTimeImmutable $publishedAt = null,
    ) {
    }

    public function publish(\DateTimeImmutable $at): static
    {
        return new static($this->title, Status::Published, $at);
    }
}

function summary(Article ...$articles): string
{
    $visible = array_filter($articles, fn (Article $a): bool => $a->status->isVisible());
    $titles = array_map(fn (Article $a): string => $a->title, $visible);

    return match (count($titles)) {
        0 => 'nothing published',
        1 => $titles[array_key_first($titles)],
        default => implode(', ', $titles),
    };
}

$draft = new Article(title: 'Benchmarks', status: Status::Draft);
$live = $draft->publish(new \DateTimeImmutable('2026-09-01'));

echo summary($draft, $live), PHP_EOL;   // Benchmarks
echo $draft->status->value, PHP_EOL;    // draft
```

像审阅拉取请求那样读这段代码。`declare(strict_types=1)` 为这个文件开启严格类型模式。声明要求传入 `int` 的地方，如果传入字符串，就会抛出 `TypeError`，不会自动转换。这个开关按文件生效，项目里要在每个文件中开启。`enum` 是真正的枚举，由一组封闭的单例对象组成。枚举可以定义方法，枚举条目也可以关联一个标量值。`readonly` 类（PHP 8.2）让所有属性在构造完成后都不可变，构造函数在同一处完成这些属性的声明和赋值。

其余语法你多半在别处见过。调用时可以用命名参数，`?` 表示可空类型，`static` 可以用作返回类型，`fn` 可以写单行闭包。`match` 做严格比较，不会贯穿到下一个分支，没有分支匹配时会抛出异常。

例子没展示的部分同样重要。这里每个边界都声明了类型，尽管语言并不强制要求。PHP 8 读取未定义的变量会发出警告，静态分析工具则把它当作错误。其他语言的开发者看着别扭的语法有两处，变量前的 `$` 和访问成员用的箭头 `->`。读上一个小时，你就不会再留意它们了。

## 最近新增的语法

最近两个版本改变了写代码的方式，用 PHP 8.4 或更新版本的项目会用到这些新语法。

```php
// PHP 8.4
final class Money
{
    public function __construct(
        public private(set) int $cents,
        public string $currency,
    ) {
    }

    public string $formatted {
        get => number_format($this->cents / 100, 2) . ' ' . $this->currency;
    }
}

$price = new Money(1999, 'EUR');
echo $price->formatted, PHP_EOL;     // 19.99 EUR
$price->cents = 5;                   // Error: Cannot modify private(set) property Money::$cents
```

`public private(set)` 表示不对称属性可见性（PHP 8.4）。属性在任何地方都能读，只有类内部才能写，Java 或 C# 开发者通常会写的那些取值方法，大半都可以省了。`get` 块写在 `$formatted` 下面，这就是属性挂钩（PHP 8.4）。你可以给属性附加逻辑，调用处的写法无须改变。剩下的取值方法大多也可以省掉。管道运算符（PHP 8.5）能把函数从左到右串起来。

```php
// PHP 8.5
$slug = '  Hello, World  '
    |> trim(...)
    |> strtolower(...)
    |> (fn (string $s): string => preg_replace('/[^a-z0-9]+/', '-', $s))
    |> (fn (string $s): string => trim($s, '-'));

echo $slug, PHP_EOL;   // hello-world
```

`trim(...)` 这种写法是一级可调用语法（PHP 8.1），可以把对函数的引用当作值，参数个数由引擎检查。再加上注解，也就是通过反射读取的结构化元数据，各个框架都用它来做路由、验证和映射，2024 年以后新建的代码库里最常见的语法就差不多都在这里了。

<img src="images/ch05-two-listings.png" alt="俯瞰桌上并排放着的两份代码清单。左边的纸已泛黄，代码密密麻麻，有几处咖啡渍和波浪形下划线。右边是张洁白的纸，代码较短，缩进清晰，几处类型标注做了高亮。一头小象手里拿着笔，正在读右边那张纸" width="560">

## 类型系统能做什么，不能做什么

**参数、返回值、属性和类常量都可以声明类型，引擎在运行时强制检查。** 联合类型（`int|string`）、交集类型（`Countable&Traversable`）、可空类型、`never`、`mixed` 和枚举都是语言的一部分。类型错误会引发异常，而非警告。严格模式下，除了允许把 `int` 拓宽为 `float`，标量之间不会发生隐式类型转换。

缺了什么，我现在就该告诉你，免得你到第三周才发现。**语言本身没有泛型。** 函数签名里写不出 `list<Order>`，参数类型写的是 `array`。PHP 社区的做法是采用一套文档注释语法，PHPStan 和 Psalm 两款静态分析工具都能读懂并据此检查。在编辑器里和持续集成过程中，`@param list<Order> $orders` 都会在静态分析时得到检查。能检查的还包括模板类型、条件类型和形状类型，表达能力远超语言本身。因此，注重类型的 PHP 项目每次构建都会按最严格的级别运行静态分析工具，把它报告的问题当作编译错误。这样的做法能否替代语言层面的泛型，得看你的习惯，由你判断。它终究是个替代方案，评估时也要把这一点考虑进去。

缺少泛型是语言本身的局限，另一项局限则来自运行时。用户态没有线程，也没有内置事件循环。可用的替代方案见[并发](ch04-concurrency.md)。

## 标准库

有了 `strpos`，又有 `str_replace`，有了 `array_key_exists`，又有 `in_array`。有些函数的第一个参数是要找的值，有些却是要在其中查找的数据。这些历史遗留的不一致确实存在，也不会消失。从 PHP 8.0 起，新函数采用统一的命名方式（`str_contains`、`array_is_list`、`array_find`），内部函数遇到错误输入会抛出 `TypeError` 和 `ValueError`，不再返回 `false`。只要编辑器配了 PHP 语言服务器，就能自动补全函数名，团队平时就靠它应付那些旧名字。另一个麻烦是字符串由字节序列组成，`strlen('é')` 的结果是 2，处理文本得用 `mb_` 系列函数。这两处是你最先会碰到的。

> 局限在于，PHP 只在运行时的函数和属性边界上强制检查声明的类型，检查不深入表达式内部，也不覆盖泛型容器中的元素。团队如果希望在编译阶段就对集合的类型有把握，得靠静态分析工具，语言本身提供不了。

## 你可以自己核实什么

用包管理器或官方 Docker 镜像 `php:8.5-cli` 装好 PHP 8.5，把第一个例子粘贴到文件里，执行 `php file.php`。然后故意把它改错。把要求传入 `Status` 枚举的参数换成字符串，去掉 `strict_types`，给枚举写一个漏掉某个分支的 `match`，再用漏掉的那个值调用它。用一门语言编程时，你每天都得跟它的错误信息打交道，花五分钟就能判断好坏。要考察类型系统，挑一个规模符合你要求的开源 PHP 项目，按最严格的级别运行 PHPStan 或 Psalm，读前二十条报告，看看哪些问题引擎没发现，静态分析工具却能查出来。
