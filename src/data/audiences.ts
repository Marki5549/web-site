// 18.12: сторінки меню «Для кого» — галузі. Кожна: болі галузі, реальні світові історії (з incidents.ts,
// з джерелами), як SCVP закриває саме ці причини, сценарій, межі, питання. Факти про SCVP — лише ті, що звірено
// з кодом і технічним описом (як у topics.ts). Юридичних статей не цитуємо: вимоги різняться за країнами.
import type { Lang } from "../i18n/ui";

export const AUDIENCE_SLUGS = ["law-firms", "accountants", "clinics", "investigators", "executives"] as const;
export type AudienceSlug = (typeof AUDIENCE_SLUGS)[number];
/** Сторінка-огляд усіх галузей. */
export const INDUSTRIES_SLUG = "industries";

export interface Audience {
  nav: string; // одне слово для меню
  who: string; // кому, для карток на огляді
  title: string;
  desc: string;
  eyebrow: string;
  h1: string;
  lead: string;
  pains: [string, string][];
  incidents: string[]; // id з incidents.ts
  how: [string, string][];
  scenario: { h: string; steps: [string, string][] };
  limits: string[];
  faq: [string, string][];
}

export const HUB = {
  uk: {
    title: "Для кого SCVP: юристи, бухгалтери, медики, детективи, керівники",
    nav: "Для кого",
    desc: "Захищений корпоративний зв'язок для юрфірм, бухгалтерій, клінік, детективних агенцій і керівників компаній. Реальні інциденти в кожній галузі й те, як SCVP закриває їхні причини.",
    eyebrow: "Для кого",
    h1: "Там, де одне повідомлення <em>коштує дорожче за весь рік зв'язку.</em>",
    lead: "Таємниця клієнта, платіжне доручення, дані пацієнта, хід розслідування, рішення ради директорів — у кожній галузі свій найцінніший секрет і свої реальні історії, як його втрачали через месенджери й дзвінки.",
    stories: "історії",
    open: "Докладніше",
    all: "Усі інциденти",
  },
  en: {
    title: "Who SCVP is for: lawyers, accountants, clinics, investigators, executives",
    nav: "Industries",
    desc: "Secure corporate communication for law firms, accounting teams, clinics, investigation agencies and company leadership. Real incidents in each field and how SCVP closes their causes.",
    eyebrow: "Industries",
    h1: "Where one message <em>costs more than a year of communication.</em>",
    lead: "Client privilege, a payment instruction, patient data, the course of an investigation, a board decision — every field has its most valuable secret and real stories of losing it through messengers and calls.",
    stories: "stories",
    open: "Read more",
    all: "All incidents",
  },
};

export const LABELS = {
  uk: {
    pains: "Знайомо?", painsH: "Що йде не так <em>з особистими месенджерами</em>",
    stories: "Реальні історії", storiesH: "Так це вже <em>ставалося у світі</em>",
    storiesP: "Публічні випадки з посиланнями на джерела. Причини й те, як їх закрито в SCVP, — наша оцінка.",
    cause: "Причина", fix: "Як це закрито в SCVP", limit: "Межа", src: "Джерела",
    how: "Що отримуєте", howH: "SCVP <em>під вашу роботу</em>",
    scenario: "Як це виглядає", limits: "Чесно про межі", faq: "Питання й відповіді",
    others: "Інші галузі", cta: "Запросити демо", demo: "Спробувати демо",
  },
  en: {
    pains: "Sound familiar?", painsH: "What goes wrong <em>with personal messengers</em>",
    stories: "Real stories", storiesH: "This has <em>already happened</em>",
    storiesP: "Public cases with links to sources. The causes and how SCVP closes them are our own assessment.",
    cause: "Cause", fix: "How SCVP closes it", limit: "Limit", src: "Sources",
    how: "What you get", howH: "SCVP <em>for your work</em>",
    scenario: "What it looks like", limits: "Honest limits", faq: "Questions and answers",
    others: "Other industries", cta: "Request a demo", demo: "Try the demo",
  },
};

export const AUDIENCES: Record<Lang, Record<AudienceSlug, Audience>> = {
  uk: {
    "law-firms": {
      nav: "Юристам",
      who: "Юрфірми й адвокатські об'єднання",
      title: "Захищений месенджер для юристів і адвокатів — SCVP",
      desc: "SCVP для юрфірм і адвокатів: зашифровані дзвінки й чати зі справами клієнтів, окремий сервер фірми без історії листування, схвалення кожного телефону, стирання робочих даних при звільненні чи втраті телефону.",
      eyebrow: "Юристам і адвокатам",
      h1: "Таємниця клієнта <em>не має жити в особистому месенджері.</em>",
      lead: "Юристи щодня обговорюють справи клієнтів у дзвінках і чатах. SCVP дає фірмі власний канал: окремий сервер без історії листування, наскрізне шифрування і контроль над кожним телефоном, де є робочі розмови.",
      pains: [
        ["Акаунт належить юристу, а не фірмі", "Фірма не бачить, на яких пристроях відкрито листування з подробицями справ, і не може цього змінити."],
        ["Юрист іде — розмови лишаються", "Після звільнення робочі розмови про клієнтів так і лежать в особистому телефоні колишнього співробітника."],
        ["Телефон утрачено або вилучено", "Особистий месенджер не дає фірмі відключити пристрій від робочих розмов і стерти їх."],
        ["Історія в хмарі сервісу", "Багато месенджерів і корпоративних чатів зберігають історію на сервері: злам сервера чи акаунта — і роки листування в чужих руках."],
      ],
      incidents: ["vaza-jato", "grubman", "teleMessage"],
      how: [
        ["Окремий сервер фірми", "Лише для вашої фірми — у нашій інфраструктурі або у вашій. Історії листування й ключів до змісту на ньому немає."],
        ["Дзвінки з кодом перевірки", "Однаковий код на обох екранах показує, що посередника немає. До перевірки мікрофон заблоковано."],
        ["Схвалення кожного телефону", "Новий пристрій працює лише після підпису адміністратора фірми ключем із захищеного чипа його телефона."],
        ["Відкликання і стирання", "Юрист пішов чи телефон утрачено — доступ відкликається з порталу, робочі дані SCVPPhone стираються. Особисте не зачіпається."],
        ["Файли до 100 МБ", "Договори й скани — з наскрізним шифруванням, контролем типів файлів і автовидаленням за потреби."],
        ["Zero Sight", "У суді, в дорозі чи в переговорній текст повідомлень приховано від чужих очей і камер."],
      ],
      scenario: { h: "Партнер у суді, асистентка в офісі", steps: [
        ["09:40", "Асистентка надсилає партнеру скан довіреності в SCVP. Файл зашифровано на її телефоні; сервер фірми передає лише шифротекст."],
        ["10:05", "Перед засіданням партнер дзвонить колезі: на обох екранах той самий код перевірки — розмова без посередника."],
        ["13:30", "Молодший юрист звільняється. Адміністратор відкликає його телефон у порталі й стирає робочі дані — листування про клієнтів з телефону зникає."],
      ]},
      limits: [
        "Розмови лише всередині фірми: клієнти поза фірмою в SCVP не додаються.",
        "Групових чатів і відеодзвінків немає — лише один-на-один.",
        "Архіву листування для суду чи регулятора немає: історія на сервері не зберігається за задумом.",
        "SCVP не захищає пошту, файлові сервери й системи документообігу фірми.",
      ],
      faq: [
        ["Чи можна юристу обговорювати справи клієнтів у WhatsApp чи Signal?", "Зміст у них зашифровано, але фірма не керує доступом: не схвалює пристрої, не відкликає доступ після звільнення й не стирає робочі розмови з утраченого телефону. Чи прийнятно це, залежить від вимог фірми й клієнтів. SCVP дає саме цей контроль фірмі."],
        ["Де зберігаються розмови?", "Лише на телефонах співрозмовників, у зашифрованому сховищі застосунку. Сервер передає шифротекст і не зберігає історії; недоставлені повідомлення чекають не довше 7 днів."],
        ["Що буде, якщо телефон юриста вилучать?", "Адміністратор відкликає пристрій і стирає дані застосунку, коли телефон вийде в мережу. Без зв'язку з сервером застосунок через задану кількість годин не розблоковується, а PIN видалення стирає все на екрані блокування."],
        ["Скільки коштує SCVP для фірми?", "Від $129 на місяць без ПДВ за 10 ліцензій ($12,90 за ліцензію) з окремим сервером. 25 ліцензій — $299, 50 — $549. Понад 50 ліцензій або сервер у вашій інфраструктурі — за запитом."],
      ],
    },
    accountants: {
      nav: "Бухгалтерам",
      who: "Бухгалтерії, фінвідділи, аудитори",
      title: "Захищений зв'язок для бухгалтерії й фінансового відділу — SCVP",
      desc: "SCVP для бухгалтерів і фінансових відділів: підтвердження платежів голосом лише з перевірених телефонів колег, код перевірки в кожному дзвінку, захист від deepfake-«керівника», окремий сервер компанії.",
      eyebrow: "Бухгалтерам і фінвідділам",
      h1: "«Терміново переведи, це я» — <em>тепер це може сказати і ШІ.</em>",
      lead: "Голос і обличчя керівника вже підробляють за кілька хвилин публічного відео. Фінансовому відділу потрібен канал, у якому «керівник» — це справді його телефон, схвалений адміністратором компанії.",
      pains: [
        ["Голос більше не доказ", "Клон голосу керівника робиться з інтерв'ю чи виступу. Звичайний дзвінок не показує, хто насправді на лінії."],
        ["«Новий номер» керівника", "У публічному месенджері будь-хто створює акаунт з фото директора і пише «терміново, конфіденційно»."],
        ["Реквізити в чатах", "Рахунки, зарплатні відомості й банківські дані розлітаються особистими месенджерами без контролю компанії."],
        ["Звільнення бухгалтера", "Робоче листування з фінансовими даними лишається в його особистому телефоні."],
      ],
      incidents: ["arup", "energy-2019", "ss7-o2"],
      how: [
        ["Лише свої", "У довіднику SCVP — тільки співробітники вашої компанії. Повідомлення від стороннього акаунта «під директора» прийти не може."],
        ["Код перевірки в дзвінку", "Однаковий код на обох екранах і статус пристрою співрозмовника: перевірений колега — зелений, новий пристрій — попередження."],
        ["Просте правило для платежів", "«Платіжні доручення голосом — лише через SCVP». Його легко пояснити кожному й легко перевірити."],
        ["Без SMS і номера", "Вхід не прив'язаний до SMS чи номера телефону — перехоплення кодів у мережі оператора нічого не дає."],
        ["Файли з контролем", "Рахунки й відомості — з наскрізним шифруванням, обмеженням типів файлів і автовидаленням."],
        ["Відкликання за секунди", "Бухгалтер звільнився чи загубив телефон — доступ відкликається з порталу, робочі дані стираються."],
      ],
      scenario: { h: "П'ятниця, 17:50, «терміновий платіж»", steps: [
        ["17:50", "Бухгалтерці в особистий месенджер пише «директор» з нового номера: терміново оплатити рахунок постачальника."],
        ["17:52", "За правилом компанії вона дзвонить директору в SCVP. Справжній директор відповідає зі свого схваленого телефона: про платіж він нічого не знає."],
        ["17:55", "Платіж не проведено. Адміністратор фіксує спробу; фальшивий акаунт до SCVP дістатися не міг — там лише свої."],
      ]},
      limits: [
        "SCVP охоплює зв'язок усередині компанії. Доручення від зовнішніх партнерів і постачальників треба перевіряти окремо.",
        "SCVP не замінює банківську автентифікацію й не захищає пошту.",
        "Архіву листування для аудитора чи регулятора немає: історія не зберігається на сервері.",
        "Групових чатів немає — лише розмови один-на-один.",
      ],
      faq: [
        ["Чи захистить SCVP від deepfake-дзвінка «керівника»?", "Сторонній акаунт не може написати чи подзвонити в SCVP: користувачів заводить адміністратор, а кожен їхній телефон підписано його ключем. Якщо фінансові доручення голосом приймаються лише в SCVP, дзвінок «керівника» з іншого каналу вже сам по собі сигнал тривоги."],
        ["А якщо в шахрая опиниться телефон самого директора?", "Захищають PIN застосунку, відкликання з порталу й віддалене стирання. Розблокований телефон у чужих руках — межа будь-якого месенджера."],
        ["Чи можна спілкуватися в SCVP з клієнтами бухгалтерської фірми?", "Ні, SCVP — для співробітників однієї компанії. Для розмов з клієнтами він не призначений."],
        ["Скільки це коштує?", "Від $129 на місяць без ПДВ за 10 ліцензій з окремим сервером. 25 ліцензій — $299, 50 — $549."],
      ],
    },
    clinics: {
      nav: "Медикам",
      who: "Приватні клініки, медичні центри, психотерапевти",
      title: "Захищений месенджер для клінік і лікарів — SCVP",
      desc: "SCVP для клінік і лікарів: обговорення пацієнтів у зашифрованих розмовах лише між працівниками, без сторонніх у чаті, без історії на сервері, з відкликанням доступу при звільненні чи втраті телефону.",
      eyebrow: "Медикам",
      h1: "Дані пацієнта <em>не місце в групі WhatsApp.</em>",
      lead: "Лікарі обговорюють пацієнтів у месенджерах, бо так швидше. SCVP зберігає цю швидкість, але прибирає головні ризики: сторонніх у розмові, листування на сервері й телефони, які організація не контролює.",
      pains: [
        ["Сторонній у групі", "У групу легко помилково додати не того — і він бачить імена, діагнози, адреси пацієнтів."],
        ["Особисті телефони", "Клініка не знає, на яких пристроях лежать фото обстежень і обговорення пацієнтів."],
        ["Записи на сервері", "Найчутливіші дані, що зберігаються на сервері у вигляді, придатному для читання, стають ціллю для шантажистів."],
        ["Звільнення працівника", "Розмови про пацієнтів лишаються в його телефоні назавжди."],
      ],
      incidents: ["nhs-lanarkshire", "vastaamo"],
      how: [
        ["Лише працівники клініки", "Сторонню людину додати до розмови неможливо: довідник — лише ваші працівники."],
        ["Без історії на сервері", "Сервер передає шифротекст і нічого не зберігає; розмови — лише на телефонах, зашифровані."],
        ["Фото без метаданих", "Знімки в чаті — з наскрізним шифруванням; дані EXIF (місце, пристрій) прибираються."],
        ["Автовидалення", "Повідомлення й файли можуть зникати на обох телефонах після заданого часу."],
        ["Zero Sight", "У коридорі чи в палаті текст на екрані приховано від сторонніх очей і камер."],
        ["Контроль пристроїв", "Кожен телефон схвалює адміністратор; при звільненні — відкликання й стирання робочих даних."],
      ],
      scenario: { h: "Нічне чергування", steps: [
        ["02:10", "Черговий лікар фотографує ЕКГ і надсилає кардіологу в SCVP. Фото зашифровано, метадані знімка прибрано."],
        ["02:14", "Кардіолог дзвонить у SCVP: код перевірки збігся, розмова — лише між двома телефонами."],
        ["08:00", "Повідомлення з налаштованим автовидаленням зникають з обох телефонів. На сервері їх не було й немає."],
      ]},
      limits: [
        "SCVP — канал зв'язку, а не медична інформаційна система чи електронна медична картка.",
        "Пацієнти в SCVP не додаються: розмови лише між працівниками.",
        "Групових чатів немає — лише один-на-один.",
        "Відповідність вимогам щодо медичних даних у вашій країні оцінюйте разом зі своїм юристом.",
      ],
      faq: [
        ["Чи можна обговорювати пацієнтів у SCVP?", "SCVP створений для конфіденційних розмов працівників: наскрізне шифрування, лише свої в довіднику, без історії на сервері, контроль пристроїв. Чи достатньо цього для ваших вимог щодо медичних даних, вирішує ваша організація з юристом."],
        ["Де зберігаються фото обстежень?", "Лише на телефонах відправника й отримувача, у зашифрованому сховищі застосунку. Їх не видно в галереї телефона, доки людина сама не збереже файл."],
        ["Що буде, коли лікар звільниться?", "Адміністратор відкликає його телефон у порталі й стирає робочі дані SCVPPhone. Особисті фото й інші застосунки не зачіпаються."],
        ["Скільки це коштує?", "Від $129 на місяць без ПДВ за 10 ліцензій з окремим сервером. 25 ліцензій — $299, 50 — $549."],
      ],
    },
    investigators: {
      nav: "Детективам",
      who: "Детективні агенції, служби безпеки компаній",
      title: "Захищений зв'язок для детективів і служб безпеки — SCVP",
      desc: "SCVP для детективних агенцій і служб безпеки: зашифровані дзвінки поза мережею оператора, вхід без номера телефону й SMS, схвалення кожного пристрою, миттєве відкликання й стирання польового телефона.",
      eyebrow: "Детективам і службам безпеки",
      h1: "Ви стежите за іншими. <em>Хтось може стежити за вами.</em>",
      lead: "Хід розслідування, джерела, адреси, графік спостереження — те, що протилежна сторона хоче дізнатися найбільше. Звичайні дзвінки й SMS проходять мережею оператора, а паролі крадуть за наймом.",
      pains: [
        ["Мережа оператора", "Дзвінки й SMS можна перехопити: оператори зв'язку самі стають ціллю, а протокол SS7 роками дозволяє перенаправляти повідомлення."],
        ["Хакери за наймом", "Протилежна сторона може замовити злам пошти й месенджерів ваших співробітників — фішингом пароля вистачає."],
        ["Польовий телефон", "Телефон агента можна загубити, у нього можуть відібрати. На ньому — все листування по справі."],
        ["Номер телефону світиться", "Месенджер, прив'язаний до номера, видає вашого співробітника кожному, у кого цей номер є."],
      ],
      incidents: ["salt-typhoon", "ss7-o2", "dark-basin"],
      how: [
        ["Поза мережею оператора", "Голос шифрується на телефоні (ZRTP/SRTP) і розшифровується лише на телефоні колеги. Оператор і наш сервер бачать шифротекст."],
        ["Без номера й SMS", "Вхід — ідентифікатор компанії, номер у системі й пароль. Номер телефону не потрібен і нікому не показується."],
        ["Пароля мало", "Новий телефон працює лише після схвалення адміністратором агенції. Викрадений пароль сам по собі доступу не дає."],
        ["Віддалене стирання", "Агента затримали чи телефон утрачено — стирання з порталу. Політика «без зв'язку N годин» блокує застосунок, PIN видалення тихо стирає все."],
        ["Незвичні переміщення", "За згодою користувача в застосунку портал попереджає про пристрій, що раптом опинився в іншій країні, або одразу його блокує."],
        ["Власний сервер", "Сервер лише вашої агенції — у нашій інфраструктурі або у вашій. Сповіщення про події — у ваш Telegram."],
      ],
      scenario: { h: "Спостереження за адресою", steps: [
        ["19:20", "Агент на виїзді передає координатору фото й адресу в SCVP. Номерів телефонів одне одного вони не знають і не потребують."],
        ["21:45", "Агента затримує охорона об'єкта, телефон відбирають. Координатор у порталі відкликає пристрій зі стиранням даних."],
        ["21:46", "Щойно телефон у мережі, дані SCVPPhone стерто. Якщо телефон офлайн — застосунок не розблокується після заданої кількості годин без зв'язку."],
      ]},
      limits: [
        "SCVP захищає зміст, а не факт зв'язку: сервер бачить метадані (хто з ким, коли, IP-адреси).",
        "Шпигунська програма на самому телефоні бачить те саме, що й власник, — SCVP від неї не захищає.",
        "Розмови лише всередині агенції; з клієнтами поза нею SCVP не працює.",
        "Стирання на телефоні, який більше ніколи не вийде в мережу, гарантувати неможливо.",
      ],
      faq: [
        ["Чи потрібен номер телефону для SCVP?", "Ні. Вхід — ідентифікатор компанії, номер користувача в системі й пароль, а новий телефон схвалює адміністратор. Номер SIM-картки нікому не показується."],
        ["Що бачить оператор зв'язку?", "Що телефон обмінюється зашифрованими даними з сервером вашої агенції. Змісту розмов і повідомлень він не бачить."],
        ["Чи можна поставити сервер у себе?", "Так. Сервер може працювати в нашій інфраструктурі або у вашій; варіант у вашій інфраструктурі — за запитом."],
        ["Скільки це коштує?", "Від $129 на місяць без ПДВ за 10 ліцензій з окремим сервером. 25 ліцензій — $299, 50 — $549."],
      ],
    },
    executives: {
      nav: "Керівникам",
      who: "Власники бізнесу, правління, топменеджмент",
      title: "Захищений зв'язок для керівників і правління — SCVP",
      desc: "SCVP для керівників компаній: конфіденційні дзвінки й чати правління на окремому сервері, захист від підробки голосу й акаунтів керівника, контроль кожного телефону, «Тривога» для всієї компанії однією дією.",
      eyebrow: "Керівникам",
      h1: "Від вашого імені вже пишуть. <em>Питання — чи повірять.</em>",
      lead: "Керівник — найзручніша маска для шахраїв: фото й голос є у відкритому доступі, а співробітники звикли виконувати доручення швидко. SCVP робить так, що «ви» в робочому каналі — це завжди ваш схвалений телефон.",
      pains: [
        ["Вас підробляють", "Акаунт з вашим фото, клон голосу з інтерв'ю, відео з YouTube — і співробітнику пишуть «терміново, конфіденційно»."],
        ["Не той у чаті", "У груповий чат загального месенджера можна помилково додати сторонню людину — і вона прочитає все."],
        ["Угоди й рішення", "Переговори про угоди, кадрові й фінансові рішення не мають лежати на чужих серверах."],
        ["Криза", "Якщо скомпрометовано кілька телефонів одразу, потрібна одна дія, а не обдзвін усіх."],
      ],
      incidents: ["ferrari", "wpp", "lastpass", "signalgate"],
      how: [
        ["Вас не підробити в SCVP", "Користувачів заводить лише адміністратор, кожен телефон підписано його ключем. Акаунт «під вас» у SCVP не з'явиться."],
        ["Код перевірки", "У кожному дзвінку однаковий код на обох екранах і статус пристрою співрозмовника."],
        ["Окремий сервер", "Лише для вашої компанії, без історії листування й ключів до змісту. Може стояти у вашій інфраструктурі."],
        ["«Тривога»", "Одна дія в порталі відкликає всі пристрої компанії, за потреби — зі стиранням. Підтвердження — назва компанії й код 2FA."],
        ["Zero Sight", "У літаку, на конференції чи в переговорній текст на екрані приховано від сусідів і камер."],
        ["Журнал дій", "Кожна дія адміністраторів записується з хешем попереднього запису — зміну чи видалення запису видно."],
      ],
      scenario: { h: "Угода, яку не можна злити", steps: [
        ["Пн", "CEO і фінансовий директор обговорюють умови купівлі в SCVP. Сервер передає лише шифротекст, історії на ньому немає."],
        ["Ср", "Фінансовому директору пише «CEO» в WhatsApp з нового номера. Він дзвонить CEO в SCVP — справжній CEO нічого не писав."],
        ["Пт", "Після закриття угоди повідомлення з автовидаленням зникають з обох телефонів."],
      ]},
      limits: [
        "SCVP не захищає зовнішні канали — пошту, соцмережі, наради з партнерами.",
        "Групових чатів і відеодзвінків немає — лише розмови один-на-один.",
        "SCVP не завадить співробітнику переказати інформацію поза системою.",
        "Архіву листування для регулятора немає: історія не зберігається на сервері.",
      ],
      faq: [
        ["Чи може хтось написати мені в SCVP від імені колеги?", "Лише з телефона, який схвалив адміністратор вашої компанії. Новий пристрій колеги позначається попередженням, а в дзвінку можна звірити код."],
        ["Чи бачить постачальник SCVP наші розмови?", "Ні. Ключі шифрування — лише на телефонах, сервер передає шифротекст і не зберігає історії. Сервер можна розмістити у вашій інфраструктурі."],
        ["Що робити, якщо телефони кількох топменеджерів скомпрометовано?", "Відкликати їх у порталі, а в крайньому разі — увімкнути «Тривогу»: усі пристрої компанії відкликаються однією дією, за потреби зі стиранням даних."],
        ["Скільки це коштує?", "Від $129 на місяць без ПДВ за 10 ліцензій з окремим сервером. 25 ліцензій — $299, 50 — $549. Понад 50 або сервер у вашій інфраструктурі — за запитом."],
      ],
    },
  },
  en: {
    "law-firms": {
      nav: "Lawyers",
      who: "Law firms and legal practices",
      title: "Secure messenger for lawyers and law firms — SCVP",
      desc: "SCVP for law firms: encrypted calls and chats about client matters, a dedicated firm server with no message history, approval of every phone, wiping work data when someone leaves or loses a phone.",
      eyebrow: "For lawyers",
      h1: "Client privilege <em>should not live in a personal messenger.</em>",
      lead: "Lawyers discuss client matters in calls and chats every day. SCVP gives the firm its own channel: a dedicated server with no message history, end-to-end encryption and control over every phone that holds work conversations.",
      pains: [
        ["The account belongs to the lawyer, not the firm", "The firm cannot see which devices hold conversations about client matters, and cannot change it."],
        ["A lawyer leaves — the conversations stay", "After someone leaves, work conversations about clients remain on their personal phone."],
        ["A phone is lost or seized", "A personal messenger gives the firm no way to cut the device off from work conversations and wipe them."],
        ["History in the service’s cloud", "Many messengers and corporate chats keep history on a server: breach the server or an account, and years of messages are in someone else’s hands."],
      ],
      incidents: ["vaza-jato", "grubman", "teleMessage"],
      how: [
        ["A dedicated firm server", "For your firm only — in our infrastructure or yours. No message history and no content keys on it."],
        ["Calls with a verification code", "The same code on both screens shows there is no one in the middle. The microphone stays locked until verified."],
        ["Approval of every phone", "A new device works only after the firm’s administrator signs it with a key from the secure chip of their phone."],
        ["Revocation and wipe", "Someone leaves or loses a phone — access is revoked from the portal and SCVPPhone work data is wiped. Personal data is untouched."],
        ["Files up to 100 MB", "Contracts and scans — end-to-end encrypted, with file-type control and auto-delete if needed."],
        ["Zero Sight", "In court, on the move or in a meeting room, message text is hidden from other people’s eyes and cameras."],
      ],
      scenario: { h: "A partner in court, an assistant in the office", steps: [
        ["09:40", "The assistant sends the partner a scan of a power of attorney in SCVP. The file is encrypted on her phone; the firm’s server relays only ciphertext."],
        ["10:05", "Before the hearing the partner calls a colleague: both screens show the same verification code — no one in the middle."],
        ["13:30", "A junior lawyer leaves. The administrator revokes his phone in the portal and wipes work data — client conversations disappear from the phone."],
      ]},
      limits: [
        "Conversations inside the firm only: clients outside the firm cannot be added to SCVP.",
        "No group chats or video calls — one-to-one only.",
        "No message archive for courts or regulators: history is not kept on the server by design.",
        "SCVP does not protect the firm’s email, file servers or document management systems.",
      ],
      faq: [
        ["Can lawyers discuss client matters on WhatsApp or Signal?", "Content there is encrypted, but the firm does not control access: it does not approve devices, revoke access after someone leaves, or wipe work conversations from a lost phone. Whether that is acceptable depends on the firm’s and its clients’ requirements. SCVP gives the firm exactly that control."],
        ["Where are the conversations stored?", "Only on the participants’ phones, in the app’s encrypted storage. The server relays ciphertext and keeps no history; undelivered messages wait no longer than 7 days."],
        ["What if a lawyer’s phone is seized?", "The administrator revokes the device and wipes the app data when the phone comes online. Without contact with the server the app will not unlock after a set number of hours, and the wipe PIN erases everything at the lock screen."],
        ["How much does SCVP cost a firm?", "From $129 a month excl. VAT for 10 licences ($12.90 per licence) with a dedicated server. 25 licences — $299, 50 — $549. Over 50 licences or a server in your infrastructure — on request."],
      ],
    },
    accountants: {
      nav: "Accountants",
      who: "Accounting teams, finance departments, auditors",
      title: "Secure communication for accounting and finance teams — SCVP",
      desc: "SCVP for accountants and finance teams: payment confirmations by voice only from colleagues’ verified phones, a verification code in every call, protection against a deepfake “CEO”, a dedicated company server.",
      eyebrow: "For accountants and finance",
      h1: "“Transfer it now, it’s me” — <em>now AI can say that too.</em>",
      lead: "An executive’s voice and face can be faked from a few minutes of public video. A finance team needs a channel where “the CEO” really is the CEO’s phone, approved by the company administrator.",
      pains: [
        ["A voice is no longer proof", "A clone of an executive’s voice is made from an interview or a talk. An ordinary call does not show who is really on the line."],
        ["The CEO’s “new number”", "In a public messenger anyone can create an account with the CEO’s photo and write “urgent, confidential”."],
        ["Bank details in chats", "Invoices, payroll and bank details spread through personal messengers beyond the company’s control."],
        ["An accountant leaves", "Work conversations with financial data stay on their personal phone."],
      ],
      incidents: ["arup", "energy-2019", "ss7-o2"],
      how: [
        ["Only your people", "The SCVP directory holds only your company’s employees. A message from an outside account posing as the CEO cannot arrive."],
        ["A verification code in calls", "The same code on both screens and the status of the other person’s device: a verified colleague is green, a new device gets a warning."],
        ["A simple rule for payments", "“Payment instructions by voice — only over SCVP.” Easy to explain to everyone and easy to check."],
        ["No SMS, no phone number", "Sign-in is not tied to SMS or a phone number, so intercepting codes in the carrier network gains nothing."],
        ["Files under control", "Invoices and statements — end-to-end encrypted, with file-type limits and auto-delete."],
        ["Revocation in seconds", "An accountant leaves or loses a phone — access is revoked from the portal and work data is wiped."],
      ],
      scenario: { h: "Friday, 17:50, an “urgent payment”", steps: [
        ["17:50", "“The CEO” writes to an accountant in a personal messenger from a new number: pay a supplier’s invoice urgently."],
        ["17:52", "Following company policy, she calls the CEO in SCVP. The real CEO answers from his approved phone: he knows nothing about the payment."],
        ["17:55", "The payment is not made. The fake account could never reach SCVP — only your own people are there."],
      ]},
      limits: [
        "SCVP covers communication inside the company. Instructions from external partners and suppliers need their own verification.",
        "SCVP does not replace bank authentication and does not protect email.",
        "No message archive for auditors or regulators: history is not kept on the server.",
        "No group chats — one-to-one conversations only.",
      ],
      faq: [
        ["Will SCVP protect against a deepfake call from “the CEO”?", "An outside account cannot write or call in SCVP: the administrator creates users, and every one of their phones is signed with the administrator’s key. If voice instructions for payments are accepted only in SCVP, a call from “the CEO” on any other channel is a warning sign in itself."],
        ["What if a scammer gets hold of the CEO’s actual phone?", "The app PIN, revocation from the portal and remote wipe protect you. An unlocked phone in the wrong hands is the limit of any messenger."],
        ["Can an accounting firm talk to its clients in SCVP?", "No, SCVP is for the employees of one company. It is not designed for conversations with clients."],
        ["How much does it cost?", "From $129 a month excl. VAT for 10 licences with a dedicated server. 25 licences — $299, 50 — $549."],
      ],
    },
    clinics: {
      nav: "Healthcare",
      who: "Private clinics, medical centres, therapists",
      title: "Secure messenger for clinics and doctors — SCVP",
      desc: "SCVP for clinics and doctors: discuss patients in encrypted conversations between staff only, with no outsiders, no history on the server, and access revoked when someone leaves or loses a phone.",
      eyebrow: "For healthcare",
      h1: "Patient data <em>does not belong in a WhatsApp group.</em>",
      lead: "Doctors discuss patients in messengers because it is faster. SCVP keeps that speed but removes the main risks: outsiders in the conversation, messages on a server, and phones the organisation does not control.",
      pains: [
        ["An outsider in the group", "It is easy to add the wrong person to a group by mistake — and they see patients’ names, diagnoses and addresses."],
        ["Personal phones", "The clinic does not know which devices hold scan photos and discussions of patients."],
        ["Records on a server", "The most sensitive data, stored on a server in a readable form, becomes a target for blackmailers."],
        ["A staff member leaves", "Conversations about patients stay on their phone forever."],
      ],
      incidents: ["nhs-lanarkshire", "vastaamo"],
      how: [
        ["Clinic staff only", "An outsider cannot be added to a conversation: the directory holds only your staff."],
        ["No history on the server", "The server relays ciphertext and stores nothing; conversations live only on the phones, encrypted."],
        ["Photos without metadata", "Images in chat are end-to-end encrypted; EXIF data (location, device) is removed."],
        ["Auto-delete", "Messages and files can disappear from both phones after a set time."],
        ["Zero Sight", "In a corridor or a ward, text on the screen is hidden from other people’s eyes and cameras."],
        ["Device control", "The administrator approves every phone; when someone leaves — revocation and wipe of work data."],
      ],
      scenario: { h: "The night shift", steps: [
        ["02:10", "The doctor on duty photographs an ECG and sends it to the cardiologist in SCVP. The photo is encrypted and its metadata removed."],
        ["02:14", "The cardiologist calls in SCVP: the verification code matches, the call is between the two phones only."],
        ["08:00", "Messages with auto-delete disappear from both phones. They were never on the server."],
      ]},
      limits: [
        "SCVP is a communication channel, not a medical information system or an electronic health record.",
        "Patients are not added to SCVP: conversations are between staff only.",
        "No group chats — one-to-one only.",
        "Assess compliance with health-data requirements in your country together with your lawyer.",
      ],
      faq: [
        ["Can we discuss patients in SCVP?", "SCVP is built for confidential conversations between staff: end-to-end encryption, only your people in the directory, no history on the server, device control. Whether that meets your health-data requirements is for your organisation and its lawyer to decide."],
        ["Where are scan photos stored?", "Only on the sender’s and the recipient’s phones, in the app’s encrypted storage. They do not appear in the phone’s gallery unless the person saves the file."],
        ["What happens when a doctor leaves?", "The administrator revokes their phone in the portal and wipes SCVPPhone work data. Personal photos and other apps are untouched."],
        ["How much does it cost?", "From $129 a month excl. VAT for 10 licences with a dedicated server. 25 licences — $299, 50 — $549."],
      ],
    },
    investigators: {
      nav: "Investigators",
      who: "Investigation agencies, corporate security teams",
      title: "Secure communication for investigators and security teams — SCVP",
      desc: "SCVP for investigation agencies and security teams: calls encrypted beyond the carrier network, sign-in without a phone number or SMS, approval of every device, instant revocation and wipe of a field phone.",
      eyebrow: "For investigators and security teams",
      h1: "You watch others. <em>Someone may be watching you.</em>",
      lead: "The course of an investigation, sources, addresses, surveillance schedules — exactly what the other side wants most. Ordinary calls and SMS cross the carrier network, and passwords are stolen to order.",
      pains: [
        ["The carrier network", "Calls and SMS can be intercepted: carriers themselves become targets, and the SS7 protocol has allowed messages to be redirected for years."],
        ["Hackers for hire", "The other side can order a break-in to your staff’s email and messengers — phishing a password is enough."],
        ["The field phone", "An agent’s phone can be lost or taken. It holds every message about the case."],
        ["The phone number shows", "A messenger tied to a phone number reveals your employee to anyone who has that number."],
      ],
      incidents: ["salt-typhoon", "ss7-o2", "dark-basin"],
      how: [
        ["Beyond the carrier network", "Voice is encrypted on the phone (ZRTP/SRTP) and decrypted only on the colleague’s phone. The carrier and our server see ciphertext."],
        ["No phone number, no SMS", "Sign-in uses the company identifier, a user number in the system and a password. No phone number is needed or shown."],
        ["A password is not enough", "A new phone works only after the agency administrator approves it. A stolen password alone gives no access."],
        ["Remote wipe", "An agent is detained or a phone is lost — wipe from the portal. The “offline for N hours” policy locks the app, and the wipe PIN silently erases everything."],
        ["Unusual movements", "With the user’s consent in the app, the portal warns about a device that suddenly appears in another country, or blocks it straight away."],
        ["Your own server", "A server for your agency only — in our infrastructure or yours. Event alerts go to your Telegram."],
      ],
      scenario: { h: "Surveillance of an address", steps: [
        ["19:20", "A field agent sends the coordinator a photo and an address in SCVP. They do not know each other’s phone numbers and do not need to."],
        ["21:45", "Site security detains the agent and takes the phone. The coordinator revokes the device in the portal with a data wipe."],
        ["21:46", "As soon as the phone is online, SCVPPhone data is wiped. If it stays offline, the app will not unlock after the set number of hours without contact."],
      ]},
      limits: [
        "SCVP protects content, not the fact of communication: the server sees metadata (who, with whom, when, IP addresses).",
        "Spyware on the phone itself sees what the owner sees — SCVP does not protect against it.",
        "Conversations inside the agency only; SCVP does not work with clients outside it.",
        "A wipe cannot be guaranteed on a phone that never comes online again.",
      ],
      faq: [
        ["Does SCVP need a phone number?", "No. Sign-in uses the company identifier, the user’s number in the system and a password, and the administrator approves each new phone. The SIM number is not shown to anyone."],
        ["What does the carrier see?", "That the phone exchanges encrypted data with your agency’s server. It cannot see the content of calls or messages."],
        ["Can we host the server ourselves?", "Yes. The server can run in our infrastructure or yours; hosting in your infrastructure is on request."],
        ["How much does it cost?", "From $129 a month excl. VAT for 10 licences with a dedicated server. 25 licences — $299, 50 — $549."],
      ],
    },
    executives: {
      nav: "Executives",
      who: "Business owners, boards, senior management",
      title: "Secure communication for executives and boards — SCVP",
      desc: "SCVP for company leaders: confidential board calls and chats on a dedicated server, protection against faked executive voices and accounts, control of every phone, and Emergency mode for the whole company in one action.",
      eyebrow: "For executives",
      h1: "People already write in your name. <em>The question is whether staff believe it.</em>",
      lead: "An executive is the handiest mask for scammers: photos and voice are public, and staff are used to acting on instructions fast. SCVP makes sure that “you” in the work channel is always your approved phone.",
      pains: [
        ["You get impersonated", "An account with your photo, a voice clone from an interview, YouTube footage — and an employee receives “urgent, confidential”."],
        ["The wrong person in the chat", "An outsider can be added to a group chat in a general-purpose messenger by mistake — and read everything."],
        ["Deals and decisions", "Deal negotiations, personnel and financial decisions should not sit on someone else’s servers."],
        ["A crisis", "If several phones are compromised at once, you need one action, not a round of phone calls."],
      ],
      incidents: ["ferrari", "wpp", "lastpass", "signalgate"],
      how: [
        ["You cannot be faked in SCVP", "Only the administrator creates users, and every phone is signed with their key. An account posing as you will not appear in SCVP."],
        ["A verification code", "Every call shows the same code on both screens and the status of the other person’s device."],
        ["A dedicated server", "For your company only, with no message history and no content keys. It can run in your infrastructure."],
        ["Emergency", "One action in the portal revokes every company device, with a wipe if needed. Confirmed by the company name and a 2FA code."],
        ["Zero Sight", "On a plane, at a conference or in a meeting room, text on the screen is hidden from neighbours and cameras."],
        ["Audit log", "Every administrator action is recorded with the hash of the previous record — editing or deleting a record shows."],
      ],
      scenario: { h: "A deal that must not leak", steps: [
        ["Mon", "The CEO and the CFO discuss acquisition terms in SCVP. The server relays only ciphertext and keeps no history."],
        ["Wed", "“The CEO” messages the CFO on WhatsApp from a new number. The CFO calls the CEO in SCVP — the real CEO wrote nothing."],
        ["Fri", "After the deal closes, auto-deleting messages disappear from both phones."],
      ]},
      limits: [
        "SCVP does not protect external channels — email, social networks, meetings with partners.",
        "No group chats or video calls — one-to-one conversations only.",
        "SCVP cannot stop an employee from passing information on outside the system.",
        "No message archive for regulators: history is not kept on the server.",
      ],
      faq: [
        ["Can someone write to me in SCVP posing as a colleague?", "Only from a phone your company administrator approved. A colleague’s new device is flagged with a warning, and in a call you can compare the code."],
        ["Does the SCVP vendor see our conversations?", "No. Encryption keys live only on the phones; the server relays ciphertext and keeps no history. The server can be placed in your infrastructure."],
        ["What if several executives’ phones are compromised?", "Revoke them in the portal, and as a last resort turn on Emergency: every company device is revoked in one action, with a data wipe if needed."],
        ["How much does it cost?", "From $129 a month excl. VAT for 10 licences with a dedicated server. 25 licences — $299, 50 — $549. Over 50 or a server in your infrastructure — on request."],
      ],
    },
  },
};
