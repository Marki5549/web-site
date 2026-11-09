# Сайт SCVP Solutions

Статичний сайт (Astro): українська (`/`) і англійська (`/en/`) версії.
Результат збірки — тека `dist/`, яку віддає nginx. Node.js на сервері не потрібен.

## Збірка

```bash
npm ci
npm run build
```

Очікуваний результат: `[build] 19 page(s) built`, з'являється тека `dist/`.

Локальний перегляд: `npm run dev` → http://localhost:4321

## Що налаштувати перед публікацією — `src/config.ts`

| Значення | Що це |
|---|---|
| `SITE_URL` | **ЗАМІНИТИ** на реальний домен |
| `CONTACT_EMAIL` | **ЗАМІНИТИ** на пошту для заявок |
| `FORM_ENDPOINT` | адреса обробника форми (пізніше — пересилання в Telegram-бот). Порожньо — форма відкриває поштовий клієнт |
| `UMAMI.src`, `UMAMI.websiteId` | власний сервер статистики Umami. Порожньо — статистика вимкнена |
| `APP_SCREENS` | шляхи до скриншотів SCVPPhone (покласти в `public/screens/`). Порожньо — показуються намальовані екрани |

## Структура

- `src/views/` — сторінки (тексти обома мовами всередині кожного файла)
- `src/data/incidents.ts` — кейси інцидентів з джерелами
- `src/styles/global.css` — дизайн-система (кольори, шрифти, кнопки)
- `src/scripts/` — анімації, 3D-сцена першого екрана, форма
- `public/` — логотип, favicon

Події для Umami вже розмічені (`data-umami-event`): `cta-demo`, `demo-submit`, `lang-switch`, `incident-filter`, `faq-open`, `sas-demo`, `chain-tamper`, `arch-flow`, `email-click`.
