# Нужные Машины — Premium Industrial Landing

Светлый премиальный индустриал: бетон, металл, графит, красный акцент бренда.

## Запуск

```bash
python3 -m http.server 8000
```

Откройте в браузере: [http://localhost:8000](http://localhost:8000)

> Каталог загружается из `data/machines.json` через `fetch` — без локального сервера файл не подтянется.

## Структура

| Файл | Назначение |
|------|-----------|
| `index.html` | Разметка, секции, формы |
| `css/style.css` | Визуальная система, анимации, адаптив |
| `js/main.js` | Parallax, scroll reveal, каталог, формы, меню |
| `data/machines.json` | Карточки техники |
| `assets/logo-needed-machines.png` | Логотип |
| `assets/hero-machine.jpeg` | Hero-изображение |

## Возможности

- Sticky header с blur и стеклянным эффектом
- Hero с layered parallax (мышь, CSS transform, perspective)
- Бетонная фактура, металлические линии, красные диагональные акценты
- Premium hover на карточках категорий и каталога
- Scroll reveal, magnetic CTA-кнопки
- Формы с валидацией → `mailto:necessarymachines@gmail.com`
- `prefers-reduced-motion` и отключение parallax на мобильном
- Без тяжёлых библиотек

## Учтённые условия

- Регион: вся Беларусь
- Email: necessarymachines@gmail.com
- Цены: по запросу
- Техника: только новая, гарантия 1 год
- Лизинг: уточняется, будет добавлен позже
- Доставка: возможна
- Телефон, WhatsApp, Telegram: заглушки, без фейковых номеров

## Продакшен

Форма работает через `mailto:` — для запуска подключите backend, form service, Telegram-бот или CRM.
