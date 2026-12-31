# Sylius: A Symfony-Based E-Commerce Framework

Sylius is an e-commerce framework built from Symfony components, where WooCommerce is a plugin on a content platform. **It is meant for stores with business logic that would be hard to write as a plugin.**

```bash
composer create-project sylius/sylius-standard my-shop
cd my-shop
symfony console sylius:install
symfony server:start
```

To extend it, you write ordinary Symfony code (events, services, Doctrine entities):

```php
class OrderPlacedListener
{
    public function __construct(private LoyaltyPointsCalculator $calculator) {}

    public function onOrderPlaced(ResourceControllerEvent $event): void
    {
        $order = $event->getSubject();
        $this->calculator->awardPoints($order->getCustomer(), $order->getTotal());
    }
}
```

```yaml
services:
    App\EventListener\OrderPlacedListener:
        tags:
            - { name: kernel.event_listener, event: sylius.order.post_create, method: onOrderPlaced }
```

You use the same event listeners elsewhere in Symfony.

## When to reach for this

A storefront with custom pricing rules, order workflows, or B2B logic: tiered pricing, approval workflows, multi-warehouse fulfillment.

## When it's the wrong fit

A plain catalog with standard checkout needs. With [WooCommerce](ch09-01-woocommerce.md) you get the same result with much less setup and without knowing Symfony.

> **Under the hood:** Sylius is assembled almost entirely from reusable Symfony components (the Form component, the Workflow component for order state machines, Doctrine for persistence), like the ones you can install on their own in [Chapter 2](ch02-00-standalone-components.md).
