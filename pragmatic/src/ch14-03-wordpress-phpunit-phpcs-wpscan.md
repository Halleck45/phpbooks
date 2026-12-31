# WordPress: PHPUnit, PHPCS/WPCS, and WPScan

**Test a WordPress plugin or theme against WordPress itself.** The official scaffold sets that up.

```bash
wp scaffold plugin-tests my-plugin
cd wp-content/plugins/my-plugin
composer install
./bin/install-wp-tests.sh wordpress_test root '' localhost latest
```

```php
class DiscountCalculationTest extends WP_UnitTestCase
{
    public function test_bulk_discount_applies_over_ten_items(): void
    {
        $product = $this->factory->post->create(['post_type' => 'product']);

        $price = apply_filters('calculate_bulk_price', 100, 12);

        $this->assertEquals(90, $price);
    }
}
```

**PHP_CodeSniffer with the WordPress Coding Standards (WPCS)** ruleset catches style violations, and also common security mistakes in plugins: unescaped output, unsanitized input.

```bash
composer require --dev squizlabs/php_codesniffer wp-coding-standards/wpcs
vendor/bin/phpcs --standard=WordPress my-plugin.php
```

**WPScan** checks a running site's plugins and themes against a database of known WordPress vulnerabilities. Run it regularly to learn about newly disclosed CVEs.

```bash
wpscan --url https://example.com --api-token YOUR_TOKEN
```

## When to reach for this

Any custom plugin or theme with logic in it. Code that handles user input or payments benefits most from WPCS and its checks for unescaped output.

## When it's the wrong fit

A purely visual child theme with no PHP logic, which has little to test.

> **Under the hood:** WP_UnitTestCase runs each test inside a database transaction and rolls it back afterward. Your tests can create posts, users and options without affecting the next test.
