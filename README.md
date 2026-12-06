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
| `LEGAL.*` | реквізити власника сайту для юридичних сторінок (назва, код, адреса, країна, застосовне право) |
| `SECURITY_EMAIL` | пошта для повідомлень про вразливості (потрапляє в `security.txt`) |
| `RETENTION` | строки зберігання, названі в Політиці конфіденційності — мають збігатися з реальністю |
| `SAME_AS` | профілі компанії (LinkedIn тощо) для структурованих даних; порожньо — не виводяться |
| `APP_SCREENS` | шляхи до скриншотів SCVPPhone (покласти в `public/screens/`). Порожньо — показуються намальовані екрани |

## Структура

- `src/views/` — сторінки (тексти обома мовами всередині кожного файла)
- `src/data/incidents.ts` — кейси інцидентів з джерелами
- `src/data/features.ts` — каталог можливостей (сторінка «Можливості», `llms-full.txt`); тексти звірено з документацією `backup-all-projects/docs` на 04.12.2026
- `src/data/faq.ts` — питання й відповіді (сторінка FAQ, FAQPage, `llms-full.txt`)
- `src/styles/global.css` — дизайн-система (кольори, шрифти, кнопки)
- `src/scripts/` — анімації, 3D-сцена першого екрана, форма
- `public/` — логотип, favicon

Події для Umami вже розмічені (`data-umami-event`): `cta-demo`, `demo-submit`, `lang-switch`, `incident-filter`, `faq-open`, `sas-demo`, `chain-tamper`, `arch-flow`, `email-click`.

## Юридичні сторінки

`/privacy/`, `/terms/`, `/cookies/`, `/legal/`, `/responsible-disclosure/` (та `/en/...`). Тексти — у `src/data/legal.ts`.
Це **чернетки**: перед публікацією їх має переглянути юрист, а значення `LEGAL.*` у `src/config.ts` — заповнити.
`npm run check` (і автоматично перед `npm run build`) перелічує все, що ще не замінено.

Твердження в політиці мають бути правдивими для вашого сервера. Перевірте:
- журнали nginx зберігаються не довше `RETENTION.logsDays`;
- Umami не зберігає IP-адреси (за замовчуванням не зберігає) і налаштований без cookies;
- коли підключите форму до Telegram — це описано в розділі 5 політики (вже описано).

## Видимість для пошуку й ШІ

Генеруються під час збірки: `/robots.txt`, `/sitemap.xml` (з hreflang), `/llms.txt`, `/llms-full.txt`,
`/.well-known/security.txt`, а на кожній сторінці — структуровані дані JSON-LD (Organization, WebSite, BreadcrumbList,
SoftwareApplication, FAQPage).

Після публікації на домені:
1. Nginx має віддавати ці файли як `text/plain` / `application/xml`, а ботів — не блокувати й не обмежувати (перевірте fail2ban і rate-limit).
2. Додайте сайт у Google Search Console і Bing Webmaster Tools, подайте `https://<домен>/sitemap.xml`.
   Пошук ChatGPT і Copilot спирається на індекс Bing, Gemini і AI Overviews — на індекс Google.
3. Перебудовуйте сайт хоча б раз на півроку: `security.txt` рахує `Expires` від дати збірки.
4. Після кожного викладання нової збірки: `node scripts/indexnow.mjs` — повідомляє Bing, Yandex та інших учасників IndexNow про всі адреси з `sitemap.xml`. Ключ — файл `public/<ключ>.txt` (публічний за задумом протоколу).

5. **Збирайте сайт після коміту.** Дати `<lastmod>` у `sitemap.xml` і `dateModified` у структурованих даних беруться з git (`src/lib/lastmod.ts`): незакомічені зміни дату не зсувають.

Структуровані дані (JSON-LD) — один зв'язаний граф у `src/layouts/Base.astro`: Organization → WebSite → сторінка (WebPage / FAQPage / ContactPage) → продукт (`#scvp`) і застосунок (`#scvpphone`). Тип сторінки й додаткові поля задаються пропсами `pageType`, `pageData`, `about`; повний заголовок для пошуку — `seoTitle` (бажано до 65 символів), опис — до 160. Перевірка після викладання: https://search.google.com/test/rich-results і https://validator.schema.org.

Тематичні сторінки під пошукові запити (`/secure-calls/`, `/remote-wipe/`, `/on-premise/`, `/byod/`, `/compare/` та `/en/...`) — тексти в `src/data/topics.ts`, розмітка в `src/views/Topic.astro`. Нову тему додавайте туди ж і в `TOPIC_SLUGS`; вона автоматично потрапить у підвал, sitemap і блок «Що таке SCVP» на головній (у `llms.txt` — додати рядок у `PAGE_LIST` у `src/data/facts.ts`).
