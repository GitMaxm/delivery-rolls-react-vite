# delivery-rolls-react-vite

Одностраничный магазин доставки роллов: карточки продуктов с выбором количества, корзина с подсчётом стоимости, бесплатная доставка от 700 ₽ и форма оформления заказа. Учебный проект на React: данные о товарах лежат отдельно от компонентов, состояние корзины живёт в React Context.

## Стек

React 19, Vite, Tailwind CSS 4, imask для маски телефона.

## Запуск

```bash
npm install
npm run dev      # dev-сервер Vite
npm run build    # production-сборка в dist/
npm run preview  # предпросмотр сборки
```

## Структура

- `src/main.jsx` — входная точка, монтирование приложения
- `src/App.jsx` — композиция страницы
- `src/context/CartContext.jsx` — состояние корзины и общей суммы
- `src/data/products.js` — данные о роллах
- `src/components/` — шапка, карточки продуктов, корзина, форма заказа
- `src/index.css` — подключение Tailwind, локальный шрифт Merriweather и кастомные стили
- `public/img/` — логотип и фотографии роллов, копируются в сборку как есть
- `public/fonts/` — Merriweather (кириллица и латиница), подключается локально

## Деплой

GitHub Actions собирает проект при пуше в `main` и публикует `dist/` на GitHub Pages. Для первого запуска в настройках репозитория нужно выбрать Source → GitHub Actions.
