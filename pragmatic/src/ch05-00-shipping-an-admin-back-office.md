# Shipping an Admin Back Office

"Can we get a screen to edit the products ourselves?" Most applications need a place where someone who is not a developer edits records, approves orders, or fixes a typo in a settings table. You can spend a whole sprint building it form by form. **Instead, use a tool that generates that screen from the data model you already have.**

<img src="images/ch05-generated-desk.png" alt="A small elephant feeds a single sheet of paper into a box-shaped machine with a crank. Out of the other side rolls a complete office desk with drawers, a filing cabinet, a form and a table of rows. A person with a coffee mug watches it arrive" width="560">

Choose according to what already describes your data: an Eloquent model, a Doctrine entity, an API resource, or a WordPress post type.

- [Laravel: Filament in an Afternoon](ch05-01-laravel-filament.md) generates a full admin panel from Eloquent models.
- [Symfony: EasyAdmin and Sonata](ch05-02-symfony-easyadmin.md) gives you a light and a heavier option for a Doctrine project.
- [API Platform: An Admin Generated From Your API](ch05-03-api-platform-auto-admin.md) generates a panel from the API you already expose.
- [WordPress: Custom Post Types and ACF as a CRUD Engine](ch05-04-wordpress-cpt-as-crud.md) uses the WordPress admin itself.
- [Laravel Nova ($): The Official, Supported Alternative to Filament](ch05-05-laravel-nova.md) is a paid panel, supported by the Laravel team.
