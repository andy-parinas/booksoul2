Upgrade to Laravel 13 — Notes for booksoul2i

Summary
- Project upgraded to Laravel 13 and PHP ^8.3 in `composer.json`.
- Ran `composer update --with-all-dependencies` and tests passed (40 passed).
- Added `config/cache.php` option `serializable_classes` (default: false).

What I changed
- `composer.json`: bumped `php` to `^8.3`, `laravel/framework` to `^13.0`, `laravel/tinker` to `^3.0`, added `phpunit/phpunit:^12.0` to dev deps.
- `config/cache.php`: added `'serializable_classes' => env('CACHE_SERIALIZABLE_CLASSES', false),`

CSRF / Request Forgery
- Laravel 13 renames the CSRF middleware to `PreventRequestForgery` and adds origin-aware checks.
- I searched the application code and tests: no direct app-level references to `VerifyCsrfToken` or `ValidateCsrfToken` were found. Those classes still exist as deprecated aliases in the framework.
- If you have custom code referencing `VerifyCsrfToken`/`ValidateCsrfToken`, update to `Illuminate\Foundation\Http\Middleware\PreventRequestForgery` or use the `preventRequestForgery(...)` middleware helper.

Environment guidance
- Ensure local PHP is >= 8.3.
- Optionally set these env vars in `.env`:
  - `CACHE_SERIALIZABLE_CLASSES=false` (default) or a comma-separated list of class names if you intentionally unserialize objects from cache.
  - `BOOST_PHP_EXECUTABLE_PATH` if your `php` binary is non-standard and Boost needs it.

Next recommended steps
1. Run `vendor/bin/pint --format` to format PHP files.
2. Commit the changes.
3. Run the full test suite and manual smoke tests (browse pages, forms) to verify runtime behavior.

Commands I ran
```bash
composer update --with-all-dependencies
php artisan test --compact
```

If you want, I can:
- Run `vendor/bin/pint` and commit changes.
- Open a PR with the upgrade changes.
- Search more thoroughly for any direct middleware references and update them.
