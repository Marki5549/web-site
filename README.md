# Сайт SCVP Solutions

Статичний сайт (Astro): українська (`/`) і англійська (`/en/`) версії.
Результат збірки — тека `dist/`, яку віддає nginx. Node.js на сервері не потрібен.

## Збірка

```bash
npm ci
npm run build
```

Очікуваний результат: `[build] 47 page(s) built`, з'являється тека `dist/`.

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
- `src/data/pricing.ts` — тарифи (17.12): Team / Business / Pro з цінами, Enterprise «за запитом»; їх беруть `/pricing/`, головна, `/compare/` і `llms.txt`. Ціни міняти лише тут
- `src/data/compare.ts` — сторінка порівняння `/compare/` (матриця, сценарії, таблиця, FAQ, джерела) за схваленим макетом
- `src/views/Demo.astro` + `src/scripts/demo.ts` — інтерактивне демо `/demo/`: застосунок і портал у справжньому вигляді (кольори й розмітка — з `SCVPPhone/Views/Theme.swift` і екранів iOS, з `client-portal/src`; при зміні вигляду застосунку чи порталу оновлювати й демо), вигадана юрфірма, стан лише в браузері, нічого не надсилається
- `src/data/audiences.ts` + `src/views/Audience.astro` + `src/views/Industries.astro` — меню «Для кого»: сторінки галузей (юристи, бухгалтери, медики, детективи, керівники) і огляд `/industries/`; історії беруться з `src/data/incidents.ts`
- `src/components/PromoFilm.astro` + `src/scripts/film.ts` + `src/data/film.ts` — промо-фільм на головній (18.12): тиха заставка в рамці з розмитими краями і світінням із кольорів відео, повний фільм зі звуком у тій самій рамці, розділи (час, назви, опис), вертикальна версія на телефонах, VideoObject з Clip
- `public/video/` — файли фільму. **Перед збіркою для викладання** запусти `scripts/video/prepare.sh` (macOS + Xcode): копіює 4 фільми з `backup-all-projects/docs/Promo-video` і робить заставки й постери. Повні фільми (~45 МБ) у git не комітяться (`.gitignore`), заставки (~1,4 МБ) і постери — комітяться
- `src/components/SecurityDeep.astro` — принцип, шлях повідомлення, модель даних і перевірка (з головної перенесено на `/security/`)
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

Тематичні сторінки під пошукові запити (`/secure-calls/`, `/remote-wipe/`, `/on-premise/`, `/byod/`, `/compare/` та `/en/...`) — тексти в `src/data/topics.ts`, розмітка в `src/views/Topic.astro`. Сторінки галузей меню «Для кого» (`/law-firms/`, `/accountants/`, `/clinics/`, `/investigators/`, `/executives/`, огляд `/industries/`) — у `src/data/audiences.ts` (`AUDIENCE_SLUGS`). Нову тему додавайте туди ж і в `TOPIC_SLUGS`; вона автоматично потрапить у підвал, sitemap і блок «Що таке SCVP» на головній (у `llms.txt` — додати рядок у `PAGE_LIST` у `src/data/facts.ts`).
