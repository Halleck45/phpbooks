# Laravel: Filament in an Afternoon

From an Eloquent model, Filament generates an admin resource: a list with search and filters, a create form, an edit form, delete actions. **You configure one PHP class, and Filament renders the screens.**

```bash
composer require filament/filament
php artisan filament:install --panels
php artisan make:filament-resource Product --generate
```

The last command inspects the `products` table and pre-fills a resource class. You then adjust a short list of fields:

```php
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Select;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\IconColumn;

class ProductResource extends Resource
{
    public static function form(Form $form): Form
    {
        return $form->schema([
            TextInput::make('name')->required(),
            TextInput::make('price')->numeric()->prefix('$'),
            Select::make('category_id')->relationship('category', 'name'),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            TextColumn::make('name')->searchable(),
            TextColumn::make('price')->money('usd'),
            IconColumn::make('is_active')->boolean(),
        ]);
    }
}
```

You get a searchable, paginated screen with validated create and edit forms, without writing HTML or a controller.

## When to reach for this

Any Laravel project that needs an internal admin screen made of forms and tables, as most back offices are.

## When it's the wrong fit

A customer-facing dashboard with a custom design. You would spend your time working around the generated panel, which is designed for internal tools.

> **Under the hood:** Filament's form and table builders are fluent, chainable PHP objects (`TextInput::make(...)->required()->numeric()`). Each method call replaces an array key or a configuration option, and Filament also accepts enums and named arguments.
