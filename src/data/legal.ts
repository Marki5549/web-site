// Юридичні сторінки: політика конфіденційності, умови, cookies, реквізити, відповідальне розкриття.
// Це ЧЕРНЕТКИ для перевірки юристом. Усі значення в [квадратних дужках] — з src/config.ts (LEGAL).
// Твердження про те, що робить сайт, звірені з кодом: cookies і localStorage не використовуються,
// сторонніх ресурсів сайт не вантажить, статистика — власний Umami без cookies.

import { href, type Lang, type LegalSlug } from "../i18n/ui";
import { CONTACT_EMAIL, SECURITY_EMAIL, LEGAL, RETENTION, COMPANY, UMAMI, CONTACTS } from "../config";

export interface Block {
  id: string;
  h: string;
  p?: string[];
  ul?: string[];
  table?: [string, string][];
}
export interface Doc {
  title: string;
  desc: string;
  lead: string;
  blocks: Block[];
}

const mail = (e: string) => `<a href="mailto:${e}">${e}</a>`;
const analyticsOn = Boolean(UMAMI.src && UMAMI.websiteId);

function build(lang: Lang): Record<LegalSlug, Doc> {
  const a = (slug: string, text: string) => `<a href="${href(lang, slug)}">${text}</a>`;
  const L = LEGAL;
  const R = RETENTION;

  if (lang === "uk") {
    return {
      /* ===================================================== PRIVACY */
      privacy: {
        title: "Політика конфіденційності",
        desc: "Які дані ми збираємо на сайті SCVP Solutions, навіщо, кому передаємо, як довго зберігаємо і як ви можете реалізувати свої права.",
        lead: "Ця політика описує, як ми обробляємо персональні дані відвідувачів цього вебсайту. Коротко: ми не використовуємо cookies і рекламні трекери, збираємо лише дані, які ви самі надсилаєте у формі, та знеособлену статистику відвідувань.",
        blocks: [
          { id: "who", h: "1. Хто відповідає за ваші дані", p: [
            `Володілець персональних даних, зібраних через цей сайт, — ${L.entity} (далі — «ми», ${COMPANY}), реєстраційний номер ${L.regNo}, адреса: ${L.address}.`,
            `Питання щодо персональних даних: ${mail(CONTACT_EMAIL)}.`,
            `Ця політика стосується лише вебсайту. Обробка даних у самому продукті SCVP (застосунок SCVPPhone, портал адміністратора, сервер) регулюється договором із клієнтом-організацією, а не цією політикою.`,
          ]},
          { id: "what", h: "2. Які дані ми обробляємо і навіщо", table: [
            ["Форма «Запросити демо»", "Ім'я, компанія, робоча пошта, телефон або Telegram (необов'язково), посада (необов'язково), розмір команди, модель розгортання, ваше повідомлення. Мета: відповісти на запит і домовитися про демонстрацію."],
            ["Листування", "Адреса пошти, зміст листів і дані, які ви повідомляєте самі. Мета: відповідь на запит і ділова комунікація."],
            ["Статистика відвідувань", analyticsOn ? "Адреса сторінки, звідки ви прийшли, тип браузера й ОС, розмір екрана, мова, приблизна країна, натискання на ключові кнопки. Без cookies, без ідентифікаторів, без збереження IP-адреси в базі статистики. Мета: розуміти, які сторінки корисні." : "Статистика відвідувань наразі вимкнена. Коли її буде ввімкнено, вона працюватиме без cookies і без збереження IP-адреси; цей розділ буде оновлено."],
            ["Журнали вебсервера", `IP-адреса, час, адреса запиту, код відповіді, тип браузера. Мета: безпека, виявлення зловживань і несправностей. Зберігаємо до ${R.logsDays} днів.`],
          ]},
          { id: "basis", h: "3. Правові підстави", p: [
            "Якщо до вас застосовується Загальний регламент ЄС про захист даних (GDPR) або законодавство України про захист персональних даних, ми діємо на таких підставах:",
          ], ul: [
            "ваша згода — коли ви надсилаєте форму й ставите позначку про згоду (ви можете відкликати її в будь-який час);",
            "вжиття заходів на ваш запит перед укладенням договору — коли ви просите демонстрацію чи пропозицію;",
            "наш законний інтерес у безпеці сайту (журнали сервера) та в розумінні, як використовується сайт (знеособлена статистика).",
          ]},
          { id: "not", h: "4. Чого ми не робимо", ul: [
            "не встановлюємо cookies і не користуємося localStorage чи подібним сховищем браузера для стеження;",
            "не вантажимо на сайті скрипти, шрифти, відео чи віджети зі сторонніх серверів — шрифти й код розміщено на нашому сервері;",
            "не використовуємо рекламні трекери, піксели й профілювання;",
            "не продаємо персональні дані й не передаємо їх рекламним мережам;",
            "не приймаємо рішень на основі автоматизованої обробки, що мають правові наслідки для вас.",
          ]},
          { id: "share", h: "5. Кому ми передаємо дані", p: [
            "Лише тим, без кого неможливо обробити ваш запит:",
          ], ul: [
            "наш хостинг-провайдер — технічно приймає запити до сайту;",
            "наш поштовий сервіс — коли ви пишете нам листа;",
            "Telegram — заявки з форми пересилаються службовим повідомленням у закритий чат нашої команди, щоб ми відповіли швидше. Telegram обробляє повідомлення на власних серверах, які можуть розташовуватися за межами вашої країни, і повідомлення в такому чаті не мають наскрізного шифрування. Сервер сайту лише передає заявку в Telegram і не зберігає її на диску та не пише її зміст у журнали. Тому не вказуйте у формі конфіденційну інформацію;",
            "органи влади — лише якщо цього вимагає закон.",
          ]},
          { id: "transfer", h: "6. Передача за кордон", p: [
            "Надсилаючи форму, ви усвідомлюєте, що ваші дані можуть передаватися сервісам, перелічених у розділі 5, і оброблятися поза вашою країною. Ми передаємо лише те, що ви самі вказали у формі.",
          ]},
          { id: "retention", h: "7. Скільки ми зберігаємо", ul: [
            `заявки з форми й листування — до ${R.requestsMonths} місяців після останнього контакту або до моменту, коли ви попросите видалити;`,
            `журнали вебсервера — до ${R.logsDays} днів;`,
            analyticsOn ? `знеособлена статистика — до ${R.analyticsMonths} місяців.` : "знеособлена статистика — коли її буде ввімкнено, не довше 24 місяців.",
          ]},
          { id: "rights", h: "8. Ваші права", p: [
            `Ви маєте право: отримати доступ до своїх даних; виправити їх; видалити; обмежити обробку; заперечити проти обробки на підставі законного інтересу; отримати дані в зручному форматі; відкликати згоду. Напишіть на ${mail(CONTACT_EMAIL)} — ми відповімо протягом 30 днів.`,
            "Якщо вважаєте, що ми порушили ваші права, ви можете звернутися до наглядового органу з питань захисту даних у вашій країні. В Україні це Уповноважений Верховної Ради України з прав людини.",
          ]},
          { id: "security", h: "9. Як ми захищаємо дані", p: [
            "Сайт працює лише за HTTPS. Доступ до заявок мають лише працівники, яким це потрібно для відповіді. Жодна система не є захищеною абсолютно, і ми не обіцяємо цього; про виявлену вразливість повідомляйте за " + a("responsible-disclosure", "цими правилами") + ".",
          ]},
          { id: "kids", h: "10. Діти", p: [
            "Сайт призначений для ділової аудиторії. Ми свідомо не збираємо дані осіб молодше 16 років.",
          ]},
          { id: "changes", h: "11. Зміни політики", p: [
            `Актуальна версія завжди на цій сторінці. Дата останнього оновлення: ${L.updated}. Про суттєві зміни ми повідомимо на сайті.`,
            `Про cookies і статистику докладніше — на сторінці ${a("cookies", "«Cookies і статистика»")}.`,
          ]},
        ],
      },

      /* ===================================================== COOKIES */
      cookies: {
        title: "Cookies і статистика",
        desc: "Сайт SCVP Solutions не використовує cookies. Статистика відвідувань — власний сервер Umami без cookies; ми поважаємо сигнал Do Not Track.",
        lead: "Коротка відповідь: на цьому сайті немає cookies, а отже немає й банера згоди на них.",
        blocks: [
          { id: "cookies", h: "1. Cookies і сховище браузера", p: [
            "Сайт не встановлює cookies і не записує нічого у localStorage, sessionStorage чи IndexedDB. Вибір мови працює через адресу сторінки (/ — українська, /en/ — англійська), а не через cookie.",
          ]},
          { id: "analytics", h: "2. Статистика відвідувань", p: [
            analyticsOn
              ? "Ми вимірюємо відвідування власним сервером Umami — програмою з відкритим кодом, яку розгорнуто в нашій інфраструктурі. Дані не передаються стороннім аналітичним сервісам."
              : "Зараз статистика вимкнена. Коли її буде ввімкнено, ми користуватимемося власним сервером Umami (відкритий код, наша інфраструктура) без cookies.",
            "Вимірюється: адреса сторінки, джерело переходу, тип браузера й ОС, розмір екрана, мова, приблизна країна та натискання на ключові кнопки (наприклад «Запросити демо», перемикання мови). IP-адреса використовується лише для визначення країни й не зберігається в базі статистики.",
            "Ми не будуємо профілів відвідувачів і не відстежуємо вас між сайтами.",
          ]},
          { id: "dnt", h: "3. Як відмовитися", p: [
            "Сайт поважає сигнал Do Not Track вашого браузера: якщо він увімкнений, статистика вас не враховує. Також можна заблокувати скрипт статистики в налаштуваннях браузера чи блокувальником реклами.",
          ]},
          { id: "ext", h: "4. Сторонні ресурси і посилання", p: [
            "Шрифти, скрипти й зображення сайту розміщено на нашому сервері, тому ваш браузер не звертається до сторонніх серверів під час перегляду. Сторінка «Інциденти» містить посилання на зовнішні джерела: після переходу діють правила тих сайтів.",
          ]},
          { id: "more", h: "5. Докладніше", p: [
            `Усе про обробку персональних даних — у ${a("privacy", "Політиці конфіденційності")}. Оновлено: ${L.updated}.`,
          ]},
        ],
      },

      /* ===================================================== TERMS */
      terms: {
        title: "Умови використання сайту",
        desc: "Умови користування вебсайтом SCVP Solutions: інформаційний характер, відмова від гарантій, інтелектуальна власність, товарні знаки, матеріали про інциденти.",
        lead: "Користуючись сайтом, ви погоджуєтеся з цими умовами. Вони стосуються лише вебсайту, а не продукту SCVP, який надається за окремим договором.",
        blocks: [
          { id: "scope", h: "1. Призначення сайту", p: [
            `Сайт ${COMPANY} має інформаційний характер. Він не є публічною офертою. Умови надання продукту SCVP (застосунок, портал, сервер), технічні характеристики й гарантії визначаються договором із клієнтом; у разі розбіжностей пріоритет має договір.`,
          ]},
          { id: "info", h: "2. Інформація «як є»", p: [
            "Ми прагнемо точності, але надаємо матеріали «як є», без гарантій повноти й відповідності вашим потребам. Опис можливостей і обмежень продукту може змінюватися з розвитком системи. Матеріали сайту не є юридичною, фінансовою чи консультацією з безпеки для вашої конкретної ситуації.",
            "Ми описуємо захист у конкретних технічних властивостях і окремо вказуємо його межі. Жодна система не гарантує абсолютної безпеки.",
          ]},
          { id: "incidents", h: "3. Матеріали про інциденти", p: [
            "Сторінка «Інциденти» і пов'язані блоки переказують публічні повідомлення про інциденти безпеки з посиланнями на джерела. Аналіз причин і порівняння з архітектурою SCVP — наша власна оцінка, а не висновки офіційних розслідувань.",
            "Назви компаній і продуктів наведено лише для ідентифікації подій. Ми не стверджуємо, що їхні сучасні продукти небезпечні, і не пов'язані з жодною з них. Якщо ви помітили неточність, напишіть на " + mail(CONTACT_EMAIL) + " — ми перевіримо й виправимо.",
          ]},
          { id: "ip", h: "4. Інтелектуальна власність і товарні знаки", p: [
            `Тексти, дизайн, графіка, логотип і код сайту належать ${L.entity} або використовуються на законних підставах. Ви можете ділитися посиланнями на сторінки та цитувати короткі фрагменти з посиланням на джерело. Копіювати дизайн, код чи матеріали повністю без письмової згоди не можна.`,
            "Назви й логотипи сторонніх компаній і продуктів (зокрема Apple, iPhone, iOS, Google, Android, Telegram, Signal, WhatsApp, Slack, Wireshark) є власністю їхніх власників і згадуються лише для ідентифікації. Це не означає схвалення чи партнерства.",
          ]},
          { id: "use", h: "5. Допустиме використання", ul: [
            "не намагайтеся порушити роботу сайту, обійти захист чи автоматично збирати дані способом, що створює надмірне навантаження;",
            "помірне індексування пошуковими й ШІ-системами за правилами robots.txt дозволене;",
            "про знайдену вразливість повідомляйте за правилами " + a("responsible-disclosure", "відповідального розкриття") + " і не тестуйте чужі системи, зокрема сервери наших клієнтів.",
          ]},
          { id: "links", h: "6. Зовнішні посилання", p: [
            "Сайт може містити посилання на сторонні ресурси. Ми не контролюємо їх і не відповідаємо за їхній зміст і політики.",
          ]},
          { id: "liability", h: "7. Обмеження відповідальності", p: [
            "У межах, дозволених законом, ми не відповідаємо за збитки, що виникли внаслідок використання чи неможливості використання сайту або покладання на його інформацію. Це не обмежує відповідальності, яку закон не дозволяє обмежувати.",
          ]},
          { id: "law", h: "8. Застосовне право", p: [
            `До цих умов застосовується: ${L.governingLaw.uk}. Країна реєстрації: ${L.country}.`,
          ]},
          { id: "changes", h: "9. Зміни і контакти", p: [
            `Ми можемо змінювати ці умови; актуальна версія завжди тут. Оновлено: ${L.updated}. Питання: ${mail(CONTACT_EMAIL)}. Обробку персональних даних описує ${a("privacy", "Політика конфіденційності")}.`,
          ]},
        ],
      },

      /* ===================================================== LEGAL INFO */
      legal: {
        title: "Юридична інформація",
        desc: "Реквізити власника сайту SCVP Solutions: повна назва, реєстраційний номер, адреса, країна реєстрації й контакти.",
        lead: "Дані про особу, що керує сайтом і продуктом.",
        blocks: [
          { id: "entity", h: "Власник сайту", table: [
            ["Назва", L.entity],
            ["Торговельна марка", `${COMPANY}; застосунок ${"SCVPPhone"}`],
            ["Реєстраційний номер", L.regNo],
            ["Юридична адреса", L.address],
            ["Країна реєстрації", L.country],
            ["Пошта для запитів", CONTACT_EMAIL],
            ["Telegram", `<a href="https://t.me/${CONTACTS.telegram}">@${CONTACTS.telegram}</a>`],
            ["Телефон", `<a href="tel:${CONTACTS.phone}">${CONTACTS.phoneDisplay}</a>`],
            ["Пошта з питань безпеки", SECURITY_EMAIL],
          ]},
          { id: "docs", h: "Документи", p: [
            `${a("privacy", "Політика конфіденційності")} · ${a("terms", "Умови використання")} · ${a("cookies", "Cookies і статистика")} · ${a("responsible-disclosure", "Відповідальне розкриття")}.`,
            "Технічний бриф для служби безпеки (архітектура, модель загроз, обмеження) надаємо за запитом. Умови обробки даних клієнта в продукті визначаються договором.",
          ]},
          { id: "hosting", h: "Хостинг", p: [
            "Сайт розміщено на власному сервері. Зовнішніх сервісів для показу сторінок не використовується.",
          ]},
        ],
      },

      /* ===================================================== RESPONSIBLE DISCLOSURE */
      "responsible-disclosure": {
        title: "Повідомити про вразливість",
        desc: "Як повідомити SCVP Solutions про вразливість безпеки: що в межах, правила, строки відповіді й що ми гарантуємо дослідникам.",
        lead: "Ми розробляємо засоби захисту, тому цінуємо дослідників, які допомагають знаходити помилки. Ось як повідомити нам безпечно.",
        blocks: [
          { id: "contact", h: "1. Куди писати", p: [
            `${mail(SECURITY_EMAIL)}. Опишіть, що ви знайшли, як відтворити і який можливий вплив. Не додавайте зайвих персональних даних. Файл ${"<a href=\"/.well-known/security.txt\">security.txt</a>"} містить ті самі контакти у стандартному форматі.`,
          ]},
          { id: "scope", h: "2. Що в межах", ul: [
            "цей вебсайт і його сервер;",
            "помилки в конфігурації нашого домену й пошти (наприклад SPF, DKIM, DMARC).",
          ], p: [
            "Дослідження продукту SCVP (застосунок, портал, сервер) спершу узгодьте з нами: ми можемо надати окреме тестове середовище. Системи клієнтів, сервери, що не належать нам, і сервіси третіх сторін поза межами.",
          ]},
          { id: "rules", h: "3. Правила", ul: [
            "не отримуйте доступ до чужих даних більше, ніж потрібно, щоб підтвердити проблему, і не зберігайте їх;",
            "не виконуйте атак на доступність (DoS), не розсилайте спам, не застосовуйте соціальну інженерію щодо працівників чи клієнтів, не проникайте фізично;",
            "не публікуйте подробиць, доки ми не виправимо проблему або не мине 90 днів від вашого повідомлення — залежно від того, що настане раніше за домовленістю.",
          ]},
          { id: "reply", h: "4. Що ми робимо", ul: [
            "підтверджуємо отримання повідомлення протягом 5 робочих днів;",
            "оцінюємо вплив, повідомляємо про хід робіт і строки виправлення;",
            "за вашою згодою називаємо вас у подяці після виправлення.",
          ], p: [
            "Програми грошових винагород (bug bounty) у нас немає.",
          ]},
          { id: "harbor", h: "5. Добросовісні дослідники", p: [
            "Якщо ви діяли добросовісно й дотримувалися цих правил, ми не вживатимемо щодо вас юридичних заходів за сам факт такого дослідження.",
            `Оновлено: ${L.updated}.`,
          ]},
        ],
      },
    };
  }

  /* ============================================================ ENGLISH */
  return {
    privacy: {
      title: "Privacy policy",
      desc: "What data we collect on the SCVP Solutions website, why, who receives it, how long we keep it and how you can exercise your rights.",
      lead: "This policy describes how we process the personal data of visitors to this website. In short: we use no cookies and no advertising trackers, and collect only what you send us in the form plus anonymised visit statistics.",
      blocks: [
        { id: "who", h: "1. Who is responsible for your data", p: [
          `The controller of personal data collected through this website is ${L.entity} (“we”, ${COMPANY}), registration number ${L.regNo}, address: ${L.address}.`,
          `Questions about personal data: ${mail(CONTACT_EMAIL)}.`,
          `This policy covers the website only. Data processing inside the SCVP product itself (the SCVPPhone app, the administrator portal and the server) is governed by the contract with the customer organisation, not by this policy.`,
        ]},
        { id: "what", h: "2. What data we process and why", table: [
          ["“Request a demo” form", "Name, company, work email, phone or Telegram (optional), role (optional), team size, deployment model, your message. Purpose: to answer your request and arrange a demonstration."],
          ["Correspondence", "Email address, the content of emails and anything you tell us yourself. Purpose: replying to your request and business communication."],
          ["Visit statistics", analyticsOn ? "Page address, where you came from, browser and OS type, screen size, language, approximate country, clicks on key buttons. No cookies, no identifiers, and no IP address is stored in the statistics database. Purpose: understanding which pages are useful." : "Visit statistics are currently switched off. When enabled, they will work without cookies and without storing IP addresses; this section will then be updated."],
          ["Web server logs", `IP address, time, requested URL, response code, browser type. Purpose: security, detecting abuse and faults. Kept for up to ${R.logsDays} days.`],
        ]},
        { id: "basis", h: "3. Legal grounds", p: [
          "Where the EU General Data Protection Regulation (GDPR) or Ukrainian data-protection law applies to you, we rely on:",
        ], ul: [
          "your consent — when you submit the form and tick the consent box (you may withdraw it at any time);",
          "steps taken at your request before entering into a contract — when you ask for a demonstration or a proposal;",
          "our legitimate interest in the security of the website (server logs) and in understanding how it is used (anonymised statistics).",
        ]},
        { id: "not", h: "4. What we don’t do", ul: [
          "we set no cookies and use no localStorage or similar browser storage for tracking;",
          "we load no scripts, fonts, videos or widgets from third-party servers — fonts and code are hosted on our own server;",
          "we use no advertising trackers, pixels or profiling;",
          "we do not sell personal data or pass it to advertising networks;",
          "we make no decisions based solely on automated processing that have legal effects on you.",
        ]},
        { id: "share", h: "5. Who receives your data", p: [
          "Only those without whom we cannot handle your request:",
        ], ul: [
          "our hosting provider — technically receives requests to the website;",
          "our email service — when you write to us;",
          "Telegram — form submissions are forwarded as a service message to a private chat of our team so that we can reply faster. Telegram processes messages on its own servers, which may be outside your country, and messages in such a chat are not end-to-end encrypted. The website server only relays the submission to Telegram: it does not store it on disk or write its content to logs. Therefore do not put confidential information in the form;",
          "public authorities — only where the law requires it.",
        ]},
        { id: "transfer", h: "6. International transfers", p: [
          "By submitting the form you acknowledge that your data may be passed to the services listed in section 5 and processed outside your country. We transmit only what you entered in the form.",
        ]},
        { id: "retention", h: "7. How long we keep data", ul: [
          `form submissions and correspondence — up to ${R.requestsMonths} months after the last contact, or until you ask us to delete them;`,
          `web server logs — up to ${R.logsDays} days;`,
          analyticsOn ? `anonymised statistics — up to ${R.analyticsMonths} months.` : "anonymised statistics — once enabled, no longer than 24 months.",
        ]},
        { id: "rights", h: "8. Your rights", p: [
          `You may: access your data; correct it; erase it; restrict processing; object to processing based on legitimate interest; receive your data in a portable format; withdraw consent. Write to ${mail(CONTACT_EMAIL)} — we will reply within 30 days.`,
          "If you believe we have infringed your rights, you may complain to the data-protection supervisory authority in your country. In Ukraine this is the Ukrainian Parliament Commissioner for Human Rights.",
        ]},
        { id: "security", h: "9. How we protect data", p: [
          "The website works over HTTPS only. Access to submissions is limited to staff who need it to reply. No system is absolutely secure and we do not claim otherwise; please report any vulnerability under " + a("responsible-disclosure", "these rules") + ".",
        ]},
        { id: "kids", h: "10. Children", p: [
          "The website is intended for a business audience. We knowingly collect no data from persons under 16.",
        ]},
        { id: "changes", h: "11. Changes to this policy", p: [
          `The current version is always on this page. Last updated: ${L.updated}. We will announce material changes on the website.`,
          `More about cookies and statistics: ${a("cookies", "Cookies & analytics")}.`,
        ]},
      ],
    },

    cookies: {
      title: "Cookies & analytics",
      desc: "The SCVP Solutions website uses no cookies. Visit statistics come from our own Umami server without cookies; we honour Do Not Track.",
      lead: "The short answer: this website has no cookies, and therefore no cookie-consent banner.",
      blocks: [
        { id: "cookies", h: "1. Cookies and browser storage", p: [
          "The website sets no cookies and writes nothing to localStorage, sessionStorage or IndexedDB. The language choice works through the page address (/ for Ukrainian, /en/ for English), not through a cookie.",
        ]},
        { id: "analytics", h: "2. Visit statistics", p: [
          analyticsOn
            ? "We measure visits with our own Umami server — open-source software deployed in our infrastructure. Data is not passed to third-party analytics services."
            : "Statistics are currently switched off. When enabled, we will use our own Umami server (open source, our infrastructure) without cookies.",
          "What is measured: page address, referrer, browser and OS type, screen size, language, approximate country and clicks on key buttons (for example “Request a demo”, language switching). The IP address is used only to determine the country and is not stored in the statistics database.",
          "We build no visitor profiles and do not track you across sites.",
        ]},
        { id: "dnt", h: "3. How to opt out", p: [
          "The website honours your browser’s Do Not Track signal: if it is on, statistics ignore you. You can also block the statistics script in your browser settings or with an ad blocker.",
        ]},
        { id: "ext", h: "4. Third-party resources and links", p: [
          "The site’s fonts, scripts and images are hosted on our own server, so your browser contacts no third-party servers while viewing it. The “Incidents” page links to external sources: once you follow a link, that site’s own rules apply.",
        ]},
        { id: "more", h: "5. More", p: [
          `Everything about personal-data processing is in the ${a("privacy", "Privacy policy")}. Updated: ${L.updated}.`,
        ]},
      ],
    },

    terms: {
      title: "Website terms of use",
      desc: "Terms for using the SCVP Solutions website: informational nature, disclaimers, intellectual property, trademarks, incident materials.",
      lead: "By using the website you agree to these terms. They cover the website only, not the SCVP product, which is supplied under a separate contract.",
      blocks: [
        { id: "scope", h: "1. Purpose of the website", p: [
          `The ${COMPANY} website is informational. It is not a public offer. Terms for supplying the SCVP product (the app, the portal, the server), technical specifications and warranties are defined by the contract with the customer; in case of conflict the contract prevails.`,
        ]},
        { id: "info", h: "2. Information “as is”", p: [
          "We strive for accuracy, but materials are provided “as is”, without warranty of completeness or fitness for your needs. Descriptions of the product’s capabilities and limitations may change as the system evolves. Website materials are not legal, financial or security advice for your specific situation.",
          "We describe protection through concrete technical properties and state its limits separately. No system guarantees absolute security.",
        ]},
        { id: "incidents", h: "3. Incident materials", p: [
          "The “Incidents” page and related blocks retell public reports of security incidents with links to sources. The root-cause analysis and the comparison with SCVP’s architecture are our own assessment, not findings of any official investigation.",
          "Company and product names appear only to identify events. We do not claim that their current products are insecure and are not affiliated with any of them. If you notice an inaccuracy, write to " + mail(CONTACT_EMAIL) + " — we will check and correct it.",
        ]},
        { id: "ip", h: "4. Intellectual property and trademarks", p: [
          `The texts, design, graphics, logo and code of the website belong to ${L.entity} or are used lawfully. You may share links to pages and quote short excerpts with attribution. Copying the design, code or materials in full without written consent is not allowed.`,
          "Names and logos of third-party companies and products (including Apple, iPhone, iOS, Google, Android, Telegram, Signal, WhatsApp, Slack, Wireshark) belong to their owners and are mentioned only for identification. This implies no endorsement or partnership.",
        ]},
        { id: "use", h: "5. Acceptable use", ul: [
          "do not try to disrupt the website, bypass its protection or scrape it automatically in a way that creates excessive load;",
          "reasonable indexing by search and AI systems in line with robots.txt is permitted;",
          "report any vulnerability under the " + a("responsible-disclosure", "responsible disclosure") + " rules and do not test other people’s systems, including our customers’ servers.",
        ]},
        { id: "links", h: "6. External links", p: [
          "The website may link to third-party resources. We do not control them and are not responsible for their content or policies.",
        ]},
        { id: "liability", h: "7. Limitation of liability", p: [
          "To the extent permitted by law, we are not liable for loss arising from using or being unable to use the website or relying on its information. This does not limit liability that the law does not allow to be limited.",
        ]},
        { id: "law", h: "8. Governing law", p: [
          `These terms are governed by: ${L.governingLaw.en}. Country of registration: ${L.country}.`,
        ]},
        { id: "changes", h: "9. Changes and contact", p: [
          `We may change these terms; the current version is always here. Updated: ${L.updated}. Questions: ${mail(CONTACT_EMAIL)}. Processing of personal data is described in the ${a("privacy", "Privacy policy")}.`,
        ]},
      ],
    },

    legal: {
      title: "Legal information",
      desc: "Details of the owner of the SCVP Solutions website: full legal name, registration number, address, country of registration and contacts.",
      lead: "Details of the person operating the website and the product.",
      blocks: [
        { id: "entity", h: "Website owner", table: [
          ["Name", L.entity],
          ["Trade name", `${COMPANY}; the app is ${"SCVPPhone"}`],
          ["Registration number", L.regNo],
          ["Registered address", L.address],
          ["Country of registration", L.country],
          ["Email for enquiries", CONTACT_EMAIL],
          ["Telegram", `<a href="https://t.me/${CONTACTS.telegram}">@${CONTACTS.telegram}</a>`],
          ["Phone", `<a href="tel:${CONTACTS.phone}">${CONTACTS.phoneDisplay}</a>`],
          ["Email for security matters", SECURITY_EMAIL],
        ]},
        { id: "docs", h: "Documents", p: [
          `${a("privacy", "Privacy policy")} · ${a("terms", "Terms of use")} · ${a("cookies", "Cookies & analytics")} · ${a("responsible-disclosure", "Responsible disclosure")}.`,
          "A technical brief for your security team (architecture, threat model, limitations) is available on request. Terms for processing customer data inside the product are defined by the contract.",
        ]},
        { id: "hosting", h: "Hosting", p: [
          "The website is hosted on our own server. No external services are used to serve its pages.",
        ]},
      ],
    },

    "responsible-disclosure": {
      title: "Report a vulnerability",
      desc: "How to report a security vulnerability to SCVP Solutions: what is in scope, the rules, response times and what we promise researchers.",
      lead: "We build security tooling, so we value researchers who help find mistakes. Here is how to report to us safely.",
      blocks: [
        { id: "contact", h: "1. Where to write", p: [
          `${mail(SECURITY_EMAIL)}. Describe what you found, how to reproduce it and the possible impact. Please avoid including unnecessary personal data. The ${"<a href=\"/.well-known/security.txt\">security.txt</a>"} file carries the same contacts in the standard format.`,
        ]},
        { id: "scope", h: "2. What is in scope", ul: [
          "this website and its server;",
          "misconfiguration of our domain and email (for example SPF, DKIM, DMARC).",
        ], p: [
          "Please agree research on the SCVP product (the app, portal, server) with us first: we can provide a separate test environment. Customers’ systems, servers we don’t own and third-party services are out of scope.",
        ]},
        { id: "rules", h: "3. Rules", ul: [
          "do not access more of anyone’s data than needed to confirm the problem, and do not keep it;",
          "do not run denial-of-service attacks, send spam, use social engineering against staff or customers, or intrude physically;",
          "do not publish details until we fix the issue or 90 days pass from your report — whichever comes first by agreement.",
        ]},
        { id: "reply", h: "4. What we do", ul: [
          "acknowledge your report within 5 working days;",
          "assess the impact and keep you informed about progress and fix timelines;",
          "with your consent, credit you after the fix.",
        ], p: [
          "We do not run a paid bug-bounty programme.",
        ]},
        { id: "harbor", h: "5. Good-faith researchers", p: [
          "If you acted in good faith and followed these rules, we will not take legal action against you for the research itself.",
          `Updated: ${L.updated}.`,
        ]},
      ],
    },
  };
}

export const DOCS: Record<Lang, Record<LegalSlug, Doc>> = {
  uk: build("uk"),
  en: build("en"),
};
