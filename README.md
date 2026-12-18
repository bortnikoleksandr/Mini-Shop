# Mini Shop

Невеликий інтернет-магазин на Vue 3 і TypeScript. Користувач переглядає каталог товарів, шукає, фільтрує за категорією, сортує, відкриває сторінку товару, додає товари в обране і кошик та оформлює замовлення.

Посилання на deployed version: [Mini Shop — Vercel](https://mini-shop-ashy.vercel.app/).

## Команда і зони відповідальності

| Учасник | Роль | Зона відповідальності |
| --- | --- | --- |
| Бортнік Олександр | Тимлід, інфраструктура | Каркас, конфігурація, CI, `shared`, `app`, шапка, сторінка 404, тема |
| Бикова Поліна | Каталог | `entities/product`, `entities/category`, пошук, сортування, фільтр, каталог, сторінка товару, відгуки |
| Бугера Михайло | Кошик і замовлення | `entities/cart`, `entities/favorite`, `entities/order`, кошик, обране, оформлення, замовлення |

Детальний розподіл файлів і серія комітів описані в `docs/TEAM_PLAN.md`.

## Предметна область і API

Тема: Mini Shop. Використовується DummyJSON Products: `https://dummyjson.com/products`.

Пов'язані server-side ресурси:

- товари: `/products`, `/products/search`, `/products/category/:slug`, `/products/:id`
- категорії: `/products/categories`

Відгуки приходять разом із товаром. Оформлення замовлення відправляє `POST /carts/add`.

## Запуск

```bash
npm install
npm run dev
```

Інші команди:

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

Змінна оточення (необов'язкова): `VITE_API_URL`. Значення за замовчуванням: `https://dummyjson.com`. Приклад у `.env.example`.

Потрібен Node.js 22.22 або новіший.

## Структура FSD

- `app` - запуск застосунку, router, guards, Pinia, глобальні стилі
- `pages` - сторінки: catalog, product-details, favorites, cart, checkout, orders, not-found
- `widgets` - великі блоки: header, product-filters, product-list, cart-list, product-reviews
- `features` - дії користувача: search-products, sort-products, filter-by-category, toggle-favorite, add-to-cart, checkout-form, add-review, toggle-theme
- `entities` - предметні сутності: product, category, cart, favorite, order
- `shared` - HTTP-клієнт, конфігурація, composables, UI-kit

UI-бібліотека: PrimeVue (режим `unstyled`). `BaseButton`, `BaseInput` та `BaseTextarea` у `shared/ui` обгортають компоненти PrimeVue, зберігаючи публічний API, власні SCSS/BEM-стилі та темізацію. Решта компонентів використовує власний UI-kit.

Правила імпортів перевіряє ESLint: модуль імпортує тільки з нижчих шарів, сусідні слайси не імпортують один одного, зовнішній код використовує тільки `index.ts` слайсу.

## Server state і client state

Server state: товари, категорії, відгуки з API. Він отримується через Repository (`productRepository`, `categoryRepository`, `orderRepository`). Стан запиту (`loading`, `error`, `data`) інкапсульований у `useRequest` і composables `useProducts`, `useProduct`, `useProductsByIds`, `useCategories`.

DTO перетворюються на моделі у mapper-функціях (`productMapper`, `categoryMapper`, `orderMapper`). Компоненти DTO не бачать.

Client state у Pinia (setup stores) з persistence у `localStorage` через власний плагін `persistPlugin`:

- `cart` - кошик
- `favorites` - обрані товари
- `orders` - оформлені замовлення
- `local-reviews` - відгуки користувача
- `checkout-draft` - чернетка форми замовлення
- `theme` - вибрана тема

Стан каталогу (пошук, категорія, сортування, сторінка) зберігається в `route.query`.

## Реалізовані розширення

- lazy routes для всіх сторінок
- navigation guards із `route.meta` (захист оформлення замовлення, заголовки сторінок)
- `KeepAlive` для сторінки каталогу
- `Transition` і `TransitionGroup` для переходів між сторінками і списків
- prefetch товару при наведенні на картку
- темна тема з persistence
