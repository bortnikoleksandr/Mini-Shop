# Розподіл проєкту на трьох учасників

## Ролі (загальний опис)

**Учасник 1. Тимлід і інфраструктура.** Відповідає за основу, на якій працюють інші: налаштування проєкту, перевірки коду, спільні інструменти (запити до сервера, форми, повідомлення, збереження даних), набір базових візуальних компонентів, запуск застосунку, навігацію, шапку, сторінку 404 і тему оформлення. Пише README.

**Учасник 2. Каталог і товар.** Відповідає за все, що пов'язане з товарами: отримання товарів і категорій із сервера, пошук, фільтр, сортування, пагінацію в адресі сторінки, картку товару, сторінку товару, схожі товари та відгуки.

**Учасник 3. Кошик, обране і замовлення.** Відповідає за дії користувача з покупкою: кошик, обране, оформлення замовлення з формою і перевіркою даних, список замовлень, а також кнопки додавання в кошик і в обране.

## Учасник 1. Файли

### Конфігурація і каркас

| Файл | Що робить |
| --- | --- |
| package.json | Описує залежності та команди запуску проєкту. |
| package-lock.json | Фіксує точні версії встановлених пакетів. |
| tsconfig.json | Налаштовує строгий режим TypeScript і псевдонім `@`. |
| vite.config.ts | Підключає Vue та псевдонім `@` для збірки. |
| index.html | Задає початкову сторінку, в яку монтується застосунок. |
| public/favicon.svg | Містить іконку вкладки браузера. |
| .gitignore | Виключає з репозиторію службові та збірочні файли. |
| .nvmrc | Задає версію Node.js для команди. |
| .env.example | Показує, яку змінну оточення можна задати. |
| vercel.json | Перенаправляє всі адреси на головну сторінку для роботи роутера після деплою. |
| eslint.config.js | Налаштовує перевірку коду та правила імпортів між шарами FSD. |
| .github/workflows/ci.yml | Запускає lint, перевірку типів і збірку на кожен Pull Request. |
| .husky/pre-commit | Запускає lint і перевірку типів перед комітом. |
| .husky/commit-msg | Перевіряє, що повідомлення коміту відповідає Conventional Commits. |
| src/vite-env.d.ts | Описує типи змінних оточення Vite. |

### Шар shared: API, конфігурація, логіка

| Файл | Що робить |
| --- | --- |
| src/shared/config/index.ts | Зберігає адресу API, розмір сторінки та інші константи. |
| src/shared/api/http.ts | Містить HTTP-клієнт на fetch з методами GET і POST та класом помилки. |
| src/shared/api/errors.ts | Перетворює будь-яку помилку на текст для користувача. |
| src/shared/api/index.ts | Відкриває публічний API слайсу api. |
| src/shared/lib/format.ts | Форматує ціну та дату. |
| src/shared/lib/useRequest.ts | Керує станом запиту: дані, завантаження, помилка, повтор. |
| src/shared/lib/useMutation.ts | Керує станом змінюючої операції: pending і помилка. |
| src/shared/lib/useDebouncedRef.ts | Повертає значення з затримкою для пошуку. |
| src/shared/lib/validators.ts | Містить прості правила перевірки полів. |
| src/shared/lib/useFormValidation.ts | Рахує помилки форми та блокує некоректні дані. |
| src/shared/lib/toast.ts | Зберігає і показує повідомлення (toast). |
| src/shared/lib/persistPlugin.ts | Зберігає стан Pinia у localStorage. |
| src/shared/lib/index.ts | Відкриває публічний API слайсу lib. |

### Шар shared: UI, тема, стилі

| Файл | Що робить |
| --- | --- |
| src/shared/ui/BaseButton.vue | Кнопка з варіантами вигляду та індикатором завантаження. |
| src/shared/ui/BaseSpinner.vue | Індикатор завантаження. |
| src/shared/ui/BaseInput.vue | Текстове поле з підписом і повідомленням про помилку. |
| src/shared/ui/BaseTextarea.vue | Багаторядкове поле з підписом і помилкою. |
| src/shared/ui/BaseSelect.vue | Випадаючий список з підписом. |
| src/shared/ui/BaseCard.vue | Картка зі слотами для заголовка, вмісту і нижньої частини. |
| src/shared/ui/BaseBadge.vue | Невелика позначка з кольоровим варіантом. |
| src/shared/ui/BaseQuantity.vue | Лічильник кількості з кнопками плюс і мінус. |
| src/shared/ui/BasePagination.vue | Кнопки переходу між сторінками. |
| src/shared/ui/AsyncState.vue | Показує завантаження, помилку з повтором, порожній результат або вміст. |
| src/shared/ui/ToastHost.vue | Виводить повідомлення в куті екрана. |
| src/shared/ui/index.ts | Відкриває публічний API слайсу ui. |
| src/features/toggle-theme/model/themeStore.ts | Зберігає вибрану тему і застосовує її до сторінки. |
| src/features/toggle-theme/ui/ThemeToggle.vue | Кнопка перемикання світлої і темної теми. |
| src/features/toggle-theme/index.ts | Відкриває публічний API слайсу toggle-theme. |
| src/app/styles/main.scss | Задає кольори, змінні теми та глобальні стилі. |

### Шар app, шапка, 404, документація

| Файл | Що робить |
| --- | --- |
| src/app/main.ts | Створює застосунок і підключає Pinia та роутер. |
| src/app/App.vue | Каркас сторінки: шапка, область сторінок з переходами та KeepAlive, повідомлення. |
| src/app/providers/pinia.ts | Створює Pinia і підключає плагін збереження. |
| src/app/router/routes.ts | Описує маршрути із lazy-завантаженням сторінок. |
| src/app/router/guards.ts | Захищає оформлення замовлення і виставляє заголовок вкладки. |
| src/app/router/index.ts | Створює роутер. |
| src/app/router/meta.d.ts | Описує типи полів `route.meta`. |
| src/widgets/header/ui/AppHeader.vue | Шапка з навігацією, лічильниками і перемикачем теми. |
| src/widgets/header/index.ts | Відкриває публічний API слайсу header. |
| src/pages/not-found/ui/NotFoundPage.vue | Сторінка 404. |
| src/pages/not-found/index.ts | Відкриває публічний API слайсу not-found. |
| README.md | Описує проєкт, команду, запуск, архітектуру і розширення. |
| docs/TEAM_PLAN.md | Цей файл з розподілом ролей і комітів. |

## Учасник 2. Файли

| Файл | Що робить |
| --- | --- |
| src/entities/category/api/categoryDto.ts | Описує формат категорії з API. |
| src/entities/category/api/categoryMapper.ts | Перетворює категорію з API на модель. |
| src/entities/category/api/categoryRepository.ts | Отримує список категорій із сервера. |
| src/entities/category/model/types.ts | Описує тип категорії. |
| src/entities/category/model/useCategories.ts | Завантажує категорії і дає стан запиту. |
| src/entities/category/index.ts | Відкриває публічний API слайсу category. |
| src/entities/product/api/productDto.ts | Описує формат товару і відгуку з API. |
| src/entities/product/api/productMapper.ts | Перетворює товар з API на модель з фінальною ціною. |
| src/entities/product/api/productRepository.ts | Отримує список, один товар і кілька товарів, кешує та робить prefetch. |
| src/entities/product/model/types.ts | Описує типи товару, відгуку, сортування і параметрів списку. |
| src/entities/product/model/sortOptions.ts | Містить варіанти сортування та перевірку значення. |
| src/entities/product/model/useProducts.ts | Завантажує список товарів за параметрами. |
| src/entities/product/model/useProduct.ts | Завантажує один товар за id. |
| src/entities/product/model/useProductsByIds.ts | Завантажує товари за списком id. |
| src/entities/product/model/prefetchProduct.ts | Заздалегідь завантажує товар при наведенні. |
| src/entities/product/model/localReviewStore.ts | Зберігає відгуки користувача в Pinia. |
| src/entities/product/ui/ProductCard.vue | Картка товару зі слотом для кнопок. |
| src/entities/product/ui/ProductPrice.vue | Показує ціну і стару ціну. |
| src/entities/product/ui/ProductRating.vue | Показує рейтинг. |
| src/entities/product/index.ts | Відкриває публічний API слайсу product. |
| src/features/search-products/ui/SearchInput.vue | Поле пошуку із затримкою. |
| src/features/search-products/index.ts | Відкриває публічний API слайсу search-products. |
| src/features/sort-products/ui/SortSelect.vue | Список вибору сортування. |
| src/features/sort-products/index.ts | Відкриває публічний API слайсу sort-products. |
| src/features/filter-by-category/ui/CategorySelect.vue | Список вибору категорії. |
| src/features/filter-by-category/index.ts | Відкриває публічний API слайсу filter-by-category. |
| src/widgets/product-filters/ui/ProductFilters.vue | Об'єднує пошук, категорію, сортування і скидання. |
| src/widgets/product-filters/index.ts | Відкриває публічний API слайсу product-filters. |
| src/widgets/product-list/ui/ProductList.vue | Сітка товарів зі станами, пагінацією і кнопками в картках. |
| src/widgets/product-list/index.ts | Відкриває публічний API слайсу product-list. |
| src/pages/catalog/model/useCatalogQuery.ts | Синхронізує пошук, категорію, сортування і сторінку з адресою. |
| src/pages/catalog/ui/CatalogPage.vue | Сторінка каталогу. |
| src/pages/catalog/index.ts | Відкриває публічний API слайсу catalog. |
| src/features/add-review/model/useReviewForm.ts | Керує полями, перевіркою і збереженням відгуку. |
| src/features/add-review/ui/ReviewForm.vue | Форма додавання відгуку. |
| src/features/add-review/index.ts | Відкриває публічний API слайсу add-review. |
| src/widgets/product-reviews/ui/ProductReviews.vue | Список відгуків із форми і сервера та форма додавання. |
| src/widgets/product-reviews/index.ts | Відкриває публічний API слайсу product-reviews. |
| src/pages/product-details/ui/ProductDetailsPage.vue | Сторінка товару з галереєю, описом, відгуками і схожими товарами. |
| src/pages/product-details/index.ts | Відкриває публічний API слайсу product-details. |

## Учасник 3. Файли

| Файл | Що робить |
| --- | --- |
| src/entities/cart/model/types.ts | Описує типи позиції кошика. |
| src/entities/cart/model/cartStore.ts | Зберігає кошик, рахує кількість і суму. |
| src/entities/favorite/model/favoriteStore.ts | Зберігає список обраних товарів. |
| src/entities/favorite/index.ts | Відкриває публічний API слайсу favorite. |
| src/entities/order/api/orderDto.ts | Описує запит і відповідь створення замовлення. |
| src/entities/order/api/orderMapper.ts | Перетворює дані замовлення у формат API і назад. |
| src/entities/order/api/orderRepository.ts | Відправляє замовлення на сервер. |
| src/entities/order/model/types.ts | Описує типи замовлення, позиції та клієнта. |
| src/entities/order/model/orderStore.ts | Зберігає оформлені замовлення. |
| src/entities/cart/ui/CartItemRow.vue | Рядок позиції кошика з кількістю і видаленням. |
| src/entities/cart/index.ts | Відкриває публічний API слайсу cart. |
| src/entities/order/ui/OrderCard.vue | Картка замовлення зі скасуванням. |
| src/entities/order/index.ts | Відкриває публічний API слайсу order. |
| src/features/add-to-cart/ui/AddToCartButton.vue | Кнопка додавання товару в кошик. |
| src/features/add-to-cart/index.ts | Відкриває публічний API слайсу add-to-cart. |
| src/features/toggle-favorite/ui/FavoriteButton.vue | Кнопка додавання і видалення з обраного. |
| src/features/toggle-favorite/index.ts | Відкриває публічний API слайсу toggle-favorite. |
| src/features/checkout-form/model/checkoutDraftStore.ts | Зберігає чернетку форми замовлення. |
| src/features/checkout-form/model/useCheckout.ts | Перевіряє форму, відправляє замовлення, керує pending і помилкою. |
| src/features/checkout-form/ui/CheckoutForm.vue | Форма оформлення з повідомленнями про помилки і кнопкою повтору. |
| src/features/checkout-form/index.ts | Відкриває публічний API слайсу checkout-form. |
| src/pages/checkout/ui/CheckoutPage.vue | Сторінка оформлення з формою і підсумком. |
| src/pages/checkout/index.ts | Відкриває публічний API слайсу checkout. |
| src/widgets/cart-list/ui/CartList.vue | Список кошика з підсумком і переходом до оформлення. |
| src/widgets/cart-list/index.ts | Відкриває публічний API слайсу cart-list. |
| src/pages/cart/ui/CartPage.vue | Сторінка кошика. |
| src/pages/cart/index.ts | Відкриває публічний API слайсу cart. |
| src/pages/favorites/model/useFavoriteProducts.ts | Завантажує товари з обраного. |
| src/pages/favorites/ui/FavoritesPage.vue | Сторінка обраного. |
| src/pages/favorites/index.ts | Відкриває публічний API слайсу favorites. |
| src/pages/orders/ui/OrdersPage.vue | Сторінка списку замовлень. |
| src/pages/orders/index.ts | Відкриває публічний API слайсу orders. |

## Серія комітів

Кожен учасник робить 4 коміти за 3 дні. Порядок між учасниками важливий: пізніші коміти використовують файли з ранніх.

| День | Коміти по порядку |
| --- | --- |
| День 1 | У1-К1, У1-К2, У2-К1, У3-К1 |
| День 2 | У1-К3, У2-К2, У3-К2, У3-К3 |
| День 3 | У2-К3, У2-К4, У3-К4, У1-К4 |

Перед роботою тимлід створює репозиторій і додає колег. Кожен коміт краще робити в окремій гілці `feature/...`, `chore/...` і зливати через Pull Request з approve від іншого учасника.

### Учасник 1

**У1-К1** (день 1), гілка `chore/project-setup`

```bash
git add package.json package-lock.json tsconfig.json vite.config.ts index.html public .gitignore .nvmrc .env.example vercel.json eslint.config.js .github .husky src/vite-env.d.ts
git commit -m "chore: add project scaffold, eslint, husky and ci"
```

**У1-К2** (день 1), гілка `feature/shared-core`

```bash
git add src/shared/config src/shared/api src/shared/lib
git commit -m "feat(shared): add http client, request composables, validation and toasts"
```

**У1-К3** (день 2), гілка `feature/shared-ui`

```bash
git add src/shared/ui src/features/toggle-theme src/app/styles
git commit -m "feat(shared): add ui kit, theme toggle and global styles"
```

**У1-К4** (день 3), гілка `feature/app-shell`

```bash
git add src/app/main.ts src/app/App.vue src/app/providers src/app/router src/widgets/header src/pages/not-found README.md docs
git commit -m "feat(app): add router with guards, header, 404 page and docs"
```

### Учасник 2

**У2-К1** (день 1), гілка `feature/product-data`

```bash
git add src/entities/category src/entities/product/api src/entities/product/model
git commit -m "feat(entities): add category and product repositories and composables"
```

**У2-К2** (день 2), гілка `feature/product-ui-filters`

```bash
git add src/entities/product/ui src/entities/product/index.ts src/features/search-products src/features/sort-products src/features/filter-by-category
git commit -m "feat(product): add product card and search, sort, category features"
```

**У2-К3** (день 3), гілка `feature/catalog-page`

```bash
git add src/widgets/product-filters src/widgets/product-list src/pages/catalog
git commit -m "feat(catalog): add catalog page with query params and pagination"
```

**У2-К4** (день 3), гілка `feature/product-details`

```bash
git add src/features/add-review src/widgets/product-reviews src/pages/product-details
git commit -m "feat(product): add details page, reviews and review form"
```

### Учасник 3

**У3-К1** (день 1), гілка `feature/cart-orders-data`

```bash
git add src/entities/cart/model src/entities/favorite src/entities/order/api src/entities/order/model
git commit -m "feat(entities): add cart, favorite and order stores and repository"
```

**У3-К2** (день 2), гілка `feature/cart-favorite-actions`

```bash
git add src/entities/cart/ui src/entities/cart/index.ts src/entities/order/ui src/entities/order/index.ts src/features/add-to-cart src/features/toggle-favorite
git commit -m "feat(features): add cart row, order card, add-to-cart and favorite buttons"
```

**У3-К3** (день 2), гілка `feature/checkout`

```bash
git add src/features/checkout-form src/pages/checkout
git commit -m "feat(checkout): add checkout form with validation and checkout page"
```

**У3-К4** (день 3), гілка `feature/cart-favorites-orders-pages`

```bash
git add src/widgets/cart-list src/pages/cart src/pages/favorites src/pages/orders
git commit -m "feat(pages): add cart, favorites and orders pages"
```
