// Тематичні сторінки під конкретні запити (віддалене стирання, власний сервер, особисті телефони, порівняння).
// Факти — лише ті, що вже звірено з документацією в facts.ts / features.ts. Про інші продукти — тільки загальновідоме,
// без порівняння «функція за функцією», яке ми не можемо перевірити; читача відсилаємо до самих постачальників.
import { href, type Lang } from "../i18n/ui";

export const TOPIC_SLUGS = ["secure-calls", "remote-wipe", "on-premise", "byod", "compare"] as const;
// 18.12: юрфірми переїхали в audiences.ts (меню «Для кого» — галузі).
export type TopicSlug = (typeof TOPIC_SLUGS)[number];

export interface TopicBlock { id: string; h: string; p?: string[]; ul?: string[] }
export interface Topic {
  nav: string; // коротка назва для меню й підвалу
  title: string; // повний <title> для пошуку (до ~65 символів); у хлібних крихтах — nav
  desc: string; // meta description
  eyebrow: string;
  h1: string;
  lead: string;
  points: string[]; // коротко «головне» над текстом
  blocks: TopicBlock[];
  faq: [string, string][];
  related: string[]; // slug-и сторінок сайту
}

const a = (lang: Lang, slug: string, text: string) => `<a href="${href(lang, slug)}">${text}</a>`;

export const TOPICS: Record<Lang, Record<TopicSlug, Topic>> = {
  uk: {
    "secure-calls": {
      nav: "Зашифровані дзвінки",
      title: "Зашифровані дзвінки для компаній з кодом безпеки — SCVP",
      desc: "Зашифровані корпоративні дзвінки SCVP: ключ створюють два телефони (ZRTP), код безпеки в кожному дзвінку, мікрофон закритий до перевірки співрозмовника.",
      eyebrow: "Зашифровані дзвінки",
      h1: "Дзвінок, який чують <em>лише двоє.</em>",
      lead: "Голосові дзвінки SCVP шифруються між двома телефонами. Сервер з'єднує дзвінок і пересилає зашифрований звук, але ключа не має, а код безпеки на екранах показує, чи немає посередника.",
      points: [
        "Ключ розмови створюють самі телефони (ZRTP); голос іде як SRTP.",
        "Дзвінок без шифрування не з'єднується.",
        "Код безпеки з 4 символів — у кожному дзвінку, заново.",
        "Мікрофон закритий, доки телефон співрозмовника не доведе свою справжність.",
      ],
      blocks: [
        { id: "encryption", h: "1. Як шифрується дзвінок", p: [
          "На початку розмови два телефони домовляються про ключ між собою (ZRTP), і голос передається зашифрованим (SRTP). Сервер з'єднує дзвінок і пересилає зашифровані пакети, але ключа не знає й прослухати розмову не може. Дзвінок без шифрування не з'єднується взагалі.",
          `Як це вписується в загальну схему захисту — на сторінці ${a("uk", "security", "Безпека")}.`,
        ]},
        { id: "code", h: "2. Код безпеки: чи немає посередника", ul: [
          "Обидва екрани показують однаковий код із 4 символів, отриманий із ключа розмови. Збігається — посередника немає.",
          "Код показується в кожному дзвінку заново: рішення з минулих дзвінків не переноситься.",
          "Якщо хтось підмінив ключі, коди відрізнятимуться; шанс випадкового збігу — близько 1 до мільйона.",
          "Код зручно звірити голосом: ви чуєте знайомий голос співрозмовника, а не лише текст на екрані.",
        ]},
        { id: "attestation", h: "3. Мікрофон закритий до перевірки", p: [
          "Кожен телефон підписує код безпеки апаратним ключем, а співрозмовник перевіряє підпис. Apple або Google підтверджують, що це справжній застосунок SCVPPhone на справжньому телефоні. Поки перевірки немає, мікрофон закритий — зазвичай це частка секунди.",
          "Якщо перевірка не пройшла, лишається червоне попередження, а говорити можна лише свідомою кнопкою «Говорити все одно».",
        ]},
        { id: "ringing", h: "4. Дзвінок доходить і на заблокований телефон", ul: [
          "Сервер будить телефон через Apple або Google. У сповіщенні — лише внутрішній номер, без імені: ім'я телефон бере зі свого довідника.",
          "Дзвінок «паркується» на сервері на кілька секунд, доки телефон прокинеться й підключиться. Застосунок може бути закритим.",
          "Якщо в працівника кілька пристроїв, сповіщення отримують усі, а дзвінок — той, що першим підключився.",
          "Другий вхідний під час розмови отримує «зайнято». На Android звичайний GSM-дзвінок ставить SCVP на паузу й відновлює розмову після завершення.",
        ]},
        { id: "limits", h: "5. Межі", ul: [
          "Лише дзвінки один-на-один: групових дзвінків і відео немає.",
          "Сервер бачить метадані: хто кому дзвонив, коли й скільки тривала розмова, IP-адреси пристроїв.",
          "Без звірки коду активну підміну ключів не помітити — тому звіряйте код.",
          "Дзвонити можна лише колегам своєї компанії.",
        ]},
      ],
      faq: [
        ["Чи може постачальник або власник сервера прослухати дзвінок SCVP?", "Ні. Ключ розмови створюють і тримають лише два телефони, а сервер пересилає зашифровані пакети. Щоб втрутитися, сервер мав би підмінити ключі — тоді коди безпеки на телефонах не збіглися б."],
        ["Навіщо звіряти код безпеки в кожному дзвінку?", "Код показує, що між телефонами немає посередника. Він створюється заново для кожної розмови, тож перевірка в минулому дзвінку не гарантує безпеки наступного."],
        ["Чи можна подзвонити через SCVP на звичайний номер?", "Ні. SCVP з'єднує лише співробітників вашої компанії між собою; дзвінків на звичайні телефонні номери немає."],
      ],
      related: ["security", "app", "compare"],
    },
    "remote-wipe": {
      nav: "Віддалене стирання",
      title: "Віддалене стирання й відкликання телефона — SCVP",
      desc: "Віддалене стирання в SCVP: відкликання втраченого телефона за секунди, стирання даних застосунку на iPhone і Android з підтвердженням, «Тривога».",
      eyebrow: "Віддалене стирання",
      h1: "Телефон втрачено. <em>Доступ закрито за секунди.</em>",
      lead: "Адміністратор компанії відкликає пристрій у порталі: телефон одразу втрачає доступ до дзвінків і повідомлень, а дані застосунку можна віддалено стерти. Портал показує «стерто» лише після підтвердження від самого телефона.",
      points: [
        "Відкликання діє одразу: пароль підключення змінюється, з'єднання обриваються, ключі чату цього пристрою видаляються.",
        "Стирання даних застосунку — разом із відкликанням, за бажанням адміністратора.",
        "Інші пристрої співробітника продовжують працювати.",
        "Режим «Тривога» відкликає всі пристрої компанії однією дією.",
      ],
      blocks: [
        { id: "revoke", h: "1. Що відбувається при відкликанні", p: [
          "Адміністратор вибирає пристрій у порталі й відкликає його. Пристрій одразу втрачає доступ до дзвінків і чату: пароль підключення користувача змінюється, активні з'єднання обриваються, а ключі чату саме цього пристрою видаляються з сервера. Нові повідомлення на нього більше не шифруються.",
          "Інші пристрої того самого співробітника продовжують працювати. Підпис адміністратора в застосунку робить відкликання остаточним і для телефонів колег: вони зберігають підписаний список відкликань, який має бути не старшим за 30 днів.",
        ]},
        { id: "wipe", h: "2. Як виконується віддалене стирання", ul: [
          "<strong>Android</strong> виконує команду за кілька секунд, якщо телефон у мережі.",
          "<strong>iPhone</strong> — через сповіщення (якщо сповіщення дозволені й телефон розблоковували хоча б раз після увімкнення) або під час наступного відкриття застосунку.",
          "Стираються дані застосунку: розмови, файли, ключі, історія дзвінків. Решту телефона стирання не зачіпає.",
          "Портал позначає пристрій «стерто» лише після того, як телефон сам підтвердить стирання. Після цього пристрій більше не займає ліцензію.",
        ]},
        { id: "offline", h: "3. Якщо телефон не виходить у мережу", p: [
          "Телефон, який більше ніколи не з'єднається із сервером, стерти віддалено неможливо — так працює будь-яке віддалене стирання. Для цього випадку є політика «Телефон без зв'язку із сервером»: після N годин без зв'язку застосунок не розблоковується PIN-кодом, доки не дістанеться сервера (і після перезавантаження телефона), а після M днів сервер повідомляє адміністратора, відкликає доступ або стирає дані — на вибір адміністратора. Без PIN-блокування застосунку офлайн-блокування немає.",
          "Дані на телефоні зашифровані (AES-256-GCM). У посиленому захисті з PIN ключ не зберігається в читабельному вигляді, доки застосунок не розблоковано.",
        ]},
        { id: "duress", h: "4. PIN видалення і режим «Тривога»", ul: [
          "<strong>PIN видалення.</strong> Співробітник може задати окремий PIN: введений на екрані блокування, він мовчки стирає всі дані застосунку без жодного повідомлення — навіть під час затримки після невдалих спроб. Сервер не відрізнить його від звичайної кнопки «Видалити всі дані». Компанія може заборонити цю функцію.",
          "Автоматичного стирання після невдалих спроб навмисно немає: його легко використати проти власника.",
          "<strong>Режим «Тривога».</strong> Одна дія в порталі відкликає всі пристрої компанії — за бажанням зі стиранням і обривом поточних дзвінків. Запити на нові пристрої блокуються.",
        ]},
        { id: "audit", h: "5. Сліди в журналі", p: [
          `Кожне відкликання, стирання й підтвердження записується в журнал дій із хеш-ланцюгом і, якщо налаштовано, надсилається в Telegram-бот компанії. Докладніше — на сторінці ${a("uk", "management", "Керування")}.`,
        ]},
      ],
      faq: [
        ["Що робити, якщо співробітник загубив телефон?", "Відкликати пристрій у порталі й, за потреби, увімкнути стирання. Доступ закривається одразу; стирання виконається, щойно телефон з'єднається із сервером. Інші пристрої співробітника працюють далі."],
        ["Чи стирається весь телефон?", "Ні. Стираються лише дані застосунку SCVPPhone: розмови, файли, ключі й історія дзвінків. Фото, інші застосунки й особисті дані не зачіпаються."],
        ["Як дізнатися, що стирання справді відбулося?", "Портал показує «стерто» тільки після підтвердження від самого телефона. Доки підтвердження немає, пристрій лишається відкликаним, але не позначається стертим."],
        ["Чи можна стерти телефон, який вимкнено назавжди?", "Ні. Віддалене стирання потребує, щоб телефон вийшов у мережу. Для цього випадку є політика «Телефон без зв'язку із сервером» і шифрування даних на самому телефоні."],
      ],
      related: ["management", "security", "byod"],
    },
    "on-premise": {
      nav: "Власний сервер",
      title: "Власний сервер для захищеного зв'язку — SCVP",
      desc: "Окремий сервер SCVP для кожної компанії: Hosted або Sovereign у вашій інфраструктурі. Що зберігає сервер, чого не бачить і що потрібно для розгортання.",
      eyebrow: "Розгортання",
      h1: "Один сервер — <em>одна компанія.</em>",
      lead: "SCVP не має спільної хмари для всіх клієнтів. Кожна компанія отримує окремий сервер: його обслуговує постачальник (Hosted) або ваша команда у вашій інфраструктурі (Sovereign). В обох випадках на сервері немає ключів до змісту розмов.",
      points: [
        "Окремий сервер для кожної компанії — архітектурне правило, а не тарифна опція.",
        "Hosted: сервер обслуговує постачальник. Sovereign: сервер у вашому периметрі під вашими адміністраторами.",
        "Сервер пересилає шифротекст і не має ключів змісту.",
        "Ліцензування — за кількістю одночасно активних пристроїв.",
      ],
      blocks: [
        { id: "models", h: "1. Дві моделі", ul: [
          "<strong>Hosted.</strong> Сервер компанії розгортає й обслуговує постачальник. Постачальник має технічний доступ до сервера, але не до змісту: ключів змісту на сервері немає. Входи на сервер записуються в журнал і надсилаються в Telegram компанії.",
          "<strong>Sovereign.</strong> Сервер працює у вашій інфраструктурі під вашими адміністраторами. Постачальник допомагає з розгортанням і оновленнями.",
          `Порядок підключення й ліцензування — на сторінці ${a("uk", "deployment", "Розгортання")}.`,
        ]},
        { id: "server", h: "2. Що робить сервер і чого він не бачить", p: [
          "Сервер з'єднує дзвінки, пересилає зашифрований голос, тимчасово тримає шифротекст недоставлених повідомлень (не довше 7 днів) і зашифровані файли (7 днів), видає застосункам облікові дані, обслуговує портал адміністратора й надсилає push-сповіщення через Apple і Google.",
          "Сервер бачить метадані: хто з ким і коли спілкувався, тривалість, розміри повідомлень і файлів, IP-адреси пристроїв, список користувачів компанії. Сервер не бачить змісту дзвінків, тексту повідомлень, змісту й назв файлів і не має ключів шифрування. Історії повідомлень на сервері немає.",
        ]},
        { id: "requirements", h: "3. Що потрібно для власного розгортання", ul: [
          "Сервер (виділений або віртуальний) з публічною IP-адресою і доменним ім'ям.",
          "Сертифікат Let's Encrypt: застосунки довіряють лише кореневим сертифікатам Let's Encrypt, тож сертифікат власного корпоративного центру сертифікації чи проксі з розшифруванням TLS не підійде.",
          "Вихід із сервера до служб push-сповіщень Apple і Google — без них не дзвонитимуть телефони у фоні.",
          "Відкриті порти для дзвінків, медіа й чату; решта служб слухає лише локальні адреси.",
          "За бажанням — Telegram-бот компанії для сповіщень про події.",
        ]},
        { id: "why", h: "4. Навіщо окремий сервер", p: [
          "Окремий сервер означає, що метадані вашої компанії не змішуються з даними інших клієнтів, злам одного клієнта не відкриває інших, а ви знаєте, де фізично стоїть сервер. У моделі Sovereign сервер і його журнали лишаються у вашому периметрі.",
        ]},
      ],
      faq: [
        ["Чи можна розгорнути SCVP на власному сервері?", "Так, це модель Sovereign: сервер працює у вашій інфраструктурі під вашими адміністраторами. Потрібні публічна адреса, доменне ім'я й сертифікат Let's Encrypt."],
        ["Чи бачить постачальник наші розмови в моделі Hosted?", "Ні. Постачальник має технічний доступ до сервера, але на сервері немає ключів змісту: дзвінки й повідомлення шифруються на пристроях. Входи на сервер фіксуються в журналі й надходять у ваш Telegram."],
        ["Чи можна використати власний корпоративний сертифікат?", "Ні. Застосунки перевіряють, що сертифікат сервера виданий Let's Encrypt. Це захищає від підміни сервера, але виключає корпоративні центри сертифікації й проксі з розшифруванням TLS."],
      ],
      related: ["deployment", "platform", "security"],
    },
    byod: {
      nav: "Особисті телефони",
      title: "BYOD-застосунок для робочих дзвінків і чатів без MDM — SCVP",
      desc: "SCVPPhone — BYOD-застосунок для робочих дзвінків і чатів на особистих телефонах: без MDM, наскрізне шифрування, стирання лише робочих даних. iOS і Android.",
      eyebrow: "BYOD-застосунок",
      h1: "BYOD-застосунок для робочих дзвінків і чатів — <em>без контролю над рештою телефона.</em>",
      lead: "SCVPPhone — BYOD-застосунок: співробітник встановлює його на власний iPhone або Android. Робочі розмови живуть в окремому застосунку з власним шифруванням і блокуванням, а компанія керує лише цим застосунком — не телефоном.",
      points: [
        "Не потрібен профіль керування пристроєм (MDM): усе керування — в межах застосунку.",
        "Віддалене стирання стосується лише даних застосунку.",
        "Вхід не прив'язаний до номера телефону й SMS.",
        "Компанія не бачить інших застосунків, фото чи GPS-місцезнаходження.",
      ],
      blocks: [
        { id: "separation", h: "1. Робоче — окремо від особистого", p: [
          "Розмови, файли, ключі й історія дзвінків зберігаються лише в застосунку й зашифровані (AES-256-GCM). У застосунку власне блокування: PIN на 4–8 цифр або пароль, біометрія, блокування після згортання, зростаючі затримки після невдалих спроб. У посиленому захисті ключ даних не зберігається в читабельному вигляді, доки застосунок не розблоковано.",
          "Довідник контактів містить лише співробітників компанії, а вхід не залежить від номера телефону й оператора.",
        ]},
        { id: "visibility", h: "2. Що бачить компанія — і чого ні", ul: [
          "Бачить: схвалені пристрої співробітника в застосунку, їх стан і останній зв'язок, IP-адресу запиту на підключення нового пристрою, журнал дій.",
          "Лише за згодою співробітника і якщо ввімкнено політику «Незвичне переміщення пристрою»: місто й країну за IP-адресою (не GPS); саму IP-адресу не зберігають, історію міст — 7 днів.",
          "Не бачить: інших застосунків, фото, контактів телефона, GPS, змісту розмов.",
        ]},
        { id: "leaving", h: "3. Коли співробітник іде з компанії", p: [
          `Адміністратор відкликає його пристрої й за потреби стирає дані застосунку. Особисті дані на телефоні не зачіпаються. Як працює стирання на iPhone і Android — на сторінці ${a("uk", "remote-wipe", "Віддалене стирання")}.`,
        ]},
        { id: "approval", h: "4. Новий телефон — лише з підтвердженням", p: [
          "Пароль сам по собі не впускає новий пристрій. Застосунок показує 6-символьний код; адміністратор у застосунку звіряє його зі співробітником і підписує схвалення ключем компанії, що зберігається в захищеному чипі його телефона. Ні сервер, ні постачальник, ні вкрадений пароль від порталу не можуть схвалити телефон.",
        ]},
        { id: "limits", h: "5. Межі", ul: [
          "Знімок екрана, фото екрана іншим пристроєм чи переписування вручну застосунок не скасує.",
          "Телефон, який більше не виходить у мережу, віддалено стерти неможливо.",
          "Застосунок не захистить від шкідливої програми з повним контролем над самим телефоном.",
        ]},
      ],
      faq: [
        ["Чи потрібен MDM, щоб використовувати SCVP на особистих телефонах?", "Ні. Підтвердження пристроїв, політики, відкликання й стирання працюють у межах застосунку SCVPPhone без профілю керування телефоном."],
        ["Чи може компанія стерти мій особистий телефон?", "Ні. Віддалене стирання видаляє лише дані застосунку SCVPPhone. Фото, інші застосунки й особисті дані лишаються."],
        ["Чи бачить компанія, де я перебуваю?", "Ні, GPS не використовується. Лише якщо ви погодилися і компанія ввімкнула політику «Незвичне переміщення пристрою», сервер визначає місто й країну за IP-адресою; історія міст зберігається 7 днів."],
        ["Що таке BYOD-застосунок?", "BYOD (bring your own device) — коли співробітники працюють на власних телефонах. BYOD-застосунок відокремлює робоче від особистого: компанія керує лише ним, а не всім телефоном. SCVPPhone робить так для дзвінків, повідомлень і файлів."],
        ["На яких телефонах працює SCVPPhone?", "iPhone з iOS 16.6 і новіше та Android 8.0 і новіше. Номер телефону й SMS для входу не потрібні."],
        ["Як співробітник починає працювати?", "Встановлює SCVPPhone, входить з ідентифікатором компанії, внутрішнім номером і паролем, а потім звіряє 6-символьний код з адміністратором. Після схвалення телефон активується сам."],
        ["Скільки це коштує?", "Від $129 на місяць без ПДВ за 10 ліцензій з окремим сервером компанії; ліцензія — один активний пристрій. Деталі — на сторінці «Ціни»."],
      ],
      related: ["app", "remote-wipe", "pricing", "security"],
    },
    compare: {
      nav: "SCVP і інші месенджери",
      title: "SCVP, Signal, WhatsApp, Threema, Wire, Element: порівняння",
      desc: "SCVP, Signal, WhatsApp, Threema Work, Wire і Element: чим відрізняються споживчі й корпоративні захищені месенджери і коли SCVP не підійде.",
      eyebrow: "Порівняння",
      h1: "SCVP і інші захищені месенджери: <em>чесно про різницю.</em>",
      lead: "Signal, WhatsApp, Threema, Wire і Element шифрують розмови наскрізно. Різниця — у тому, хто керує доступом, де стоїть сервер і що компанія може зробити, коли телефон втрачено. Ось як ми бачимо місце SCVP серед них.",
      points: [
        "Signal і WhatsApp — для особистого спілкування, без керування доступом з боку компанії.",
        "Threema Work, Wire і Element — корпоративні платформи з адмініструванням і варіантами власного сервера.",
        "SCVP — дзвінки й повідомлення один-на-один для невеликих команд із високими вимогами: окремий сервер, підтвердження кожного пристрою, віддалене стирання.",
        "SCVP не підійде, якщо потрібні групові чати, відео чи архів повідомлень.",
      ],
      blocks: [
        { id: "consumer", h: "1. Signal і WhatsApp", p: [
          "Обидва шифрують повідомлення й дзвінки наскрізно за протоколом Signal і чудово підходять для особистого спілкування. Але вони створені для людей, а не для організацій: обліковий запис прив'язаний до номера телефону, у компанії немає консолі, щоб схвалювати пристрої, відкликати доступ звільненого співробітника чи стерти робочі розмови з втраченого телефона, а сервери належать постачальнику сервісу.",
        ]},
        { id: "enterprise", h: "2. Threema Work, Wire і Element", p: [
          "Це корпоративні платформи з наскрізним шифруванням, консоллю адміністратора й варіантами розгортання на власному сервері (Threema OnPrem, Wire on-premises, Element на основі протоколу Matrix). Вони підтримують групові чати й підходять великим організаціям. Конкретні можливості керування пристроями в них варто перевірити в самих постачальників — ми не порівнюємо чужі продукти функція за функцією.",
        ]},
        { id: "scvp", h: "3. Що відрізняє SCVP", ul: [
          "<strong>Окремий сервер для кожної компанії</strong> в обох моделях — Hosted і Sovereign; спільної хмари немає.",
          "<strong>Новий пристрій — лише з підписом адміністратора компанії.</strong> Ключ схвалення зберігається в захищеному чипі телефона адміністратора; ні сервер, ні постачальник, ні вкрадений пароль не можуть схвалити телефон.",
          "<strong>Код безпеки в кожному дзвінку</strong> (ZRTP) і перевірка справжності застосунку й пристрою через Apple і Google: сторонні клієнти й емулятори позначаються червоним.",
          "<strong>Віддалене стирання з підтвердженням</strong> від самого телефона, PIN видалення, режим «Тривога», політика для телефонів без зв'язку.",
          "<strong>Журнал дій із хеш-ланцюгом</strong> і сповіщення в Telegram-бот компанії.",
          "<strong>Немає історії на сервері:</strong> шифротекст недоставлених повідомлень зберігається не довше 7 днів.",
        ]},
        { id: "not-for", h: "4. Коли SCVP не підійде", ul: [
          "Потрібні групові чати чи відеодзвінки — SCVP підтримує лише дзвінки й повідомлення один-на-один.",
          "Потрібен архів листування для регулятора чи суду — історії на сервері немає за задумом.",
          "Потрібна анонімність: сервер бачить метадані (хто з ким і коли), SCVP захищає зміст.",
          "Потрібен месенджер для спілкування з клієнтами поза компанією — у SCVP лише співробітники компанії.",
        ]},
      ],
      faq: [
        ["Чим SCVP відрізняється від Signal?", "Signal — чудовий месенджер для особистого спілкування. SCVP створено для компаній: окремий сервер, підтвердження кожного пристрою адміністратором, відкликання доступу й віддалене стирання робочих розмов, журнал дій."],
        ["Чи краще SCVP за Threema Work, Wire чи Element?", "Це різні продукти. Вони пропонують групові чати й підходять великим організаціям. SCVP зосереджений на дзвінках і повідомленнях один-на-один для команд, де критичні контроль над кожним пристроєм і окремий сервер."],
        ["Чи є в SCVP групові чати?", "Ні. SCVP підтримує лише дзвінки й повідомлення з файлами один-на-один."],
      ],
      related: ["features", "security", "faq"],
    },
  },
  en: {
    "secure-calls": {
      nav: "Encrypted calls",
      title: "Encrypted business calls with a security code — SCVP",
      desc: "Encrypted business calls with SCVP: the phones create the key (ZRTP), a security code on every call, the mic stays closed until the other phone is verified.",
      eyebrow: "Encrypted calls",
      h1: "A call only <em>the two of you hear.</em>",
      lead: "SCVP voice calls are encrypted between the two phones. The server connects the call and relays encrypted audio but holds no key, and the security code on the screens shows whether anyone is in the middle.",
      points: [
        "The phones create the call key themselves (ZRTP); voice travels as SRTP.",
        "A call without encryption does not connect.",
        "A 4-character security code on every call, generated anew.",
        "The microphone stays closed until the other phone proves it is genuine.",
      ],
      blocks: [
        { id: "encryption", h: "1. How a call is encrypted", p: [
          "At the start of a call the two phones agree on a key between themselves (ZRTP), and the voice is carried encrypted (SRTP). The server connects the call and relays encrypted packets but never learns the key and cannot listen in. A call without encryption does not connect at all.",
          `How this fits the overall protection: ${a("en", "security", "Security")}.`,
        ]},
        { id: "code", h: "2. The security code: is anyone in the middle", ul: [
          "Both screens show the same 4-character code derived from the call key. If it matches, there is no one in the middle.",
          "The code is shown anew on every call: decisions from earlier calls do not carry over.",
          "If someone substituted the keys, the codes would differ; the chance of a coincidental match is about one in a million.",
          "The code is easy to compare by voice: you hear the familiar voice of the other party, not just text on a screen.",
        ]},
        { id: "attestation", h: "3. The microphone stays closed until verification", p: [
          "Each phone signs the security code with a hardware key and the other side verifies the signature. Apple or Google confirm that it is the genuine SCVPPhone app on a genuine phone. Until verification completes, the microphone stays closed — usually a fraction of a second.",
          "If verification fails, a red warning remains and speaking is possible only through the deliberate “Speak anyway” button.",
        ]},
        { id: "ringing", h: "4. Calls reach a locked phone", ul: [
          "The server wakes the phone through Apple or Google. The notification carries only an internal number, no name: the phone takes the name from its own directory.",
          "The call is “parked” on the server for a few seconds while the phone wakes and connects. The app may be closed.",
          "If an employee has several devices, all get the notification and the call goes to the one that connects first.",
          "A second incoming call during a conversation gets “busy”. On Android an ordinary GSM call pauses SCVP and resumes the conversation when it ends.",
        ]},
        { id: "limits", h: "5. Limits", ul: [
          "One-to-one calls only: there are no group calls and no video.",
          "The server sees metadata: who called whom, when and for how long, and device IP addresses.",
          "Without comparing the code, an active key substitution goes unnoticed — so compare it.",
          "You can call only colleagues in your own company.",
        ]},
      ],
      faq: [
        ["Can the vendor or the server owner listen to an SCVP call?", "No. The call key is created and held only by the two phones, and the server relays encrypted packets. To interfere, the server would have to substitute keys — and then the security codes on the phones would not match."],
        ["Why compare the security code on every call?", "The code shows there is no one between the phones. It is generated anew for each conversation, so a check on an earlier call says nothing about the next one."],
        ["Can SCVP call ordinary phone numbers?", "No. SCVP connects only your company’s employees with each other; there are no calls to ordinary phone numbers."],
      ],
      related: ["security", "app", "compare"],
    },
    "remote-wipe": {
      nav: "Remote wipe",
      title: "Remote wipe and revocation for lost phones — SCVP",
      desc: "Remote wipe in SCVP: revoke a lost or stolen phone in seconds and wipe the app’s data on iPhone and Android with device confirmation; Emergency mode.",
      eyebrow: "Remote wipe",
      h1: "Phone lost. <em>Access closed in seconds.</em>",
      lead: "The company administrator revokes the device in the portal: the phone immediately loses access to calls and messages, and the app’s data can be wiped remotely. The portal shows “wiped” only after the phone itself confirms it.",
      points: [
        "Revocation is immediate: the connection password rotates, live connections drop and that device’s chat keys are deleted.",
        "Wiping the app’s data is optional, together with revocation.",
        "The employee’s other devices keep working.",
        "Emergency mode revokes every device of the company in one action.",
      ],
      blocks: [
        { id: "revoke", h: "1. What happens on revocation", p: [
          "The administrator picks the device in the portal and revokes it. The device loses access to calls and chat at once: the user’s connection password rotates, live connections are dropped and the chat keys of that device are deleted from the server. New messages are no longer encrypted to it.",
          "The same employee’s other devices keep working. The administrator’s signature in the app makes the revocation final for colleagues’ phones too: they keep a signed revocation list that must be no older than 30 days.",
        ]},
        { id: "wipe", h: "2. How the remote wipe is carried out", ul: [
          "<strong>Android</strong> executes the command within seconds if the phone is online.",
          "<strong>iPhone</strong> through a notification (if notifications are allowed and the phone has been unlocked at least once since it was switched on) or when the app is next opened.",
          "The wipe removes the app’s data: conversations, files, keys and call history. It does not touch the rest of the phone.",
          "The portal marks the device “wiped” only after the phone itself confirms the wipe. From then on the device no longer uses a licence seat.",
        ]},
        { id: "offline", h: "3. If the phone never comes back online", p: [
          "A phone that never reconnects to the server cannot be wiped remotely — this is true of any remote wipe. For that case there is the “Phone without server contact” policy: after N hours without contact the app will not unlock with the PIN until it reaches the server (also after a phone restart), and after M days the server notifies the administrator, revokes access or wipes the data — the administrator chooses. Without an app PIN lock there is no offline lock.",
          "Data on the phone is encrypted (AES-256-GCM). With enhanced protection and a PIN, no readable key exists until the app is unlocked.",
        ]},
        { id: "duress", h: "4. Wipe PIN and Emergency mode", ul: [
          "<strong>Wipe (duress) PIN.</strong> An employee can set a separate PIN: entered on the lock screen, it silently erases all app data with no message — even during a delay after wrong attempts. The server cannot tell it from the normal “Delete all data” button. The company can disallow it.",
          "There is deliberately no automatic wipe after failed attempts: it is too easy to use against the owner.",
          "<strong>Emergency mode.</strong> One action in the portal revokes every device of the company — optionally with a wipe and dropping current calls. Requests for new devices are blocked.",
        ]},
        { id: "audit", h: "5. Audit trail", p: [
          `Every revocation, wipe and confirmation is written to the hash-chained audit log and, if configured, sent to the company’s Telegram bot. Details: ${a("en", "management", "Management")}.`,
        ]},
      ],
      faq: [
        ["What should we do if an employee loses a phone?", "Revoke the device in the portal and, if needed, enable the wipe. Access closes immediately; the wipe runs as soon as the phone connects to the server. The employee’s other devices keep working."],
        ["Does the remote wipe erase the whole phone?", "No. Only the SCVPPhone app’s data is erased: conversations, files, keys and call history. Photos, other apps and personal data are not touched."],
        ["How do we know the wipe actually happened?", "The portal shows “wiped” only after confirmation from the phone itself. Until then the device stays revoked but is not marked as wiped."],
        ["Can a phone that is switched off for good be wiped?", "No. A remote wipe needs the phone to come online. For that case there is the “Phone without server contact” policy and the encryption of data on the phone itself."],
      ],
      related: ["management", "security", "byod"],
    },
    "on-premise": {
      nav: "Dedicated & on-premise server",
      title: "Dedicated or on-premise secure messaging server — SCVP",
      desc: "A dedicated SCVP server per company: Hosted, or Sovereign on-premise in your infrastructure. What the server stores, cannot see and what self-hosting needs.",
      eyebrow: "Deployment",
      h1: "One server — <em>one company.</em>",
      lead: "SCVP has no shared cloud for all customers. Every company gets its own server: run by the vendor (Hosted) or by your team in your infrastructure (Sovereign, on-premise). In both cases the server holds no keys to the content of conversations.",
      points: [
        "A separate server per company is an architectural rule, not a pricing option.",
        "Hosted: the vendor runs the server. Sovereign: the server is inside your perimeter, under your administrators.",
        "The server relays ciphertext and holds no content keys.",
        "Licensing is by simultaneously active devices.",
      ],
      blocks: [
        { id: "models", h: "1. Two models", ul: [
          "<strong>Hosted.</strong> The vendor deploys and runs the company’s server. The vendor has technical access to the server but not to content: there are no content keys on it. Server sign-ins are written to the log and sent to the company’s Telegram.",
          "<strong>Sovereign (on-premise).</strong> The server runs in your infrastructure under your administrators. The vendor helps with deployment and updates.",
          `Onboarding and licensing: ${a("en", "deployment", "Deployment")}.`,
        ]},
        { id: "server", h: "2. What the server does and what it cannot see", p: [
          "The server connects calls, relays encrypted voice, temporarily keeps the ciphertext of undelivered messages (at most 7 days) and encrypted files (7 days), issues credentials to the apps, serves the administrator portal and sends push notifications through Apple and Google.",
          "The server sees metadata: who communicated with whom and when, duration, message and file sizes, device IP addresses and the company’s user list. It does not see call content, message text, file contents or names, and holds no encryption keys. There is no message history on the server.",
        ]},
        { id: "requirements", h: "3. What an on-premise deployment needs", ul: [
          "A server (dedicated or virtual) with a public IP address and a domain name.",
          "A Let’s Encrypt certificate: the apps trust only the Let’s Encrypt root certificates, so a certificate from your own corporate CA or a TLS-inspecting proxy will not work.",
          "Outbound access to the Apple and Google push services — without them phones do not ring in the background.",
          "Open ports for calls, media and chat; all other services listen on local addresses only.",
          "Optionally, the company’s Telegram bot for event notifications.",
        ]},
        { id: "why", h: "4. Why a dedicated server", p: [
          "A dedicated server means your company’s metadata is not mixed with other customers’ data, a breach of one customer does not expose the others, and you know where the server physically runs. In the Sovereign model the server and its logs stay inside your perimeter.",
        ]},
      ],
      faq: [
        ["Can SCVP be deployed on our own server (on-premise)?", "Yes, that is the Sovereign model: the server runs in your infrastructure under your administrators. It needs a public address, a domain name and a Let’s Encrypt certificate."],
        ["Can the vendor read our conversations in the Hosted model?", "No. The vendor has technical access to the server, but the server holds no content keys: calls and messages are encrypted on the devices. Server sign-ins are logged and sent to your Telegram."],
        ["Can we use our own corporate certificate?", "No. The apps check that the server certificate is issued by Let’s Encrypt. This protects against a substituted server but rules out corporate certificate authorities and TLS-inspecting proxies."],
      ],
      related: ["deployment", "platform", "security"],
    },
    byod: {
      nav: "Personal phones (BYOD)",
      title: "BYOD app for secure work calls and messaging, no MDM — SCVP",
      desc: "SCVPPhone is a BYOD app for work calls and chats on employees’ own phones: no MDM, end-to-end encryption, remote wipe of app data only. iOS and Android.",
      eyebrow: "BYOD app",
      h1: "A BYOD app for work calls and chats — <em>without control over the rest of the phone.</em>",
      lead: "SCVPPhone is a BYOD app: employees install it on their own iPhone or Android. Work conversations live in a separate app with its own encryption and lock, and the company manages only that app — not the phone.",
      points: [
        "No mobile device management (MDM) profile is needed: all control stays inside the app.",
        "A remote wipe affects only the app’s data.",
        "Sign-in is not tied to a phone number or SMS.",
        "The company does not see other apps, photos or GPS location.",
      ],
      blocks: [
        { id: "separation", h: "1. Work kept apart from personal", p: [
          "Conversations, files, keys and call history are stored only in the app and are encrypted (AES-256-GCM). The app has its own lock: a 4–8 digit PIN or a password, biometrics, lock after backgrounding, growing delays after wrong attempts. With enhanced protection the data key is not stored in readable form until the app is unlocked.",
          "The contact directory contains only the company’s employees, and sign-in does not depend on the phone number or the mobile operator.",
        ]},
        { id: "visibility", h: "2. What the company can and cannot see", ul: [
          "Can see: the employee’s approved devices in the app, their status and last contact, the IP address of a new device’s connection request, the audit log.",
          "Only with the employee’s consent and if the “Unusual device movement” policy is on: city and country from the IP address (not GPS); the IP itself is not stored and the city history is kept for 7 days.",
          "Cannot see: other apps, photos, the phone’s contacts, GPS, the content of conversations.",
        ]},
        { id: "leaving", h: "3. When an employee leaves", p: [
          `The administrator revokes their devices and, if needed, wipes the app’s data. Personal data on the phone is not touched. How the wipe works on iPhone and Android: ${a("en", "remote-wipe", "Remote wipe")}.`,
        ]},
        { id: "approval", h: "4. A new phone only with approval", p: [
          "A password alone does not admit a new device. The app shows a 6-character code; the administrator in the app compares it with the employee and signs the approval with the company key held in the secure chip of their phone. Neither the server, nor the vendor, nor a stolen portal password can approve a phone.",
        ]},
        { id: "limits", h: "5. Limits", ul: [
          "The app cannot undo a screenshot, a photo of the screen taken with another device or notes copied by hand.",
          "A phone that never comes back online cannot be wiped remotely.",
          "The app cannot protect against malware that has full control of the phone itself.",
        ]},
      ],
      faq: [
        ["Do we need MDM to use SCVP on personal phones?", "No. Device approval, policies, revocation and wipe work inside the SCVPPhone app without a device management profile."],
        ["Can the company wipe my personal phone?", "No. A remote wipe deletes only the SCVPPhone app’s data. Photos, other apps and personal data stay."],
        ["Can the company see where I am?", "No GPS is used. Only if you consented and the company enabled the “Unusual device movement” policy does the server derive city and country from the IP address; the city history is kept for 7 days."],
        ["What is a BYOD app?", "BYOD (bring your own device) means employees work on their own phones. A BYOD app keeps work separate from personal: the company manages only the app, not the whole phone. SCVPPhone does this for calls, messages and files."],
        ["Which phones does SCVPPhone support?", "iPhone on iOS 16.6 or later and Android 8.0 or later. No phone number or SMS is needed to sign in."],
        ["How does an employee get started?", "They install SCVPPhone, sign in with the company identifier, their internal number and password, then compare a 6-character code with the administrator. Once approved, the phone activates by itself."],
        ["How much does it cost?", "From $129 a month excluding VAT for 10 licences with the company’s dedicated server; one licence is one active device. Details on the Pricing page."],
      ],
      related: ["app", "remote-wipe", "pricing", "security"],
    },
    compare: {
      nav: "SCVP vs other messengers",
      title: "SCVP vs Signal, WhatsApp, Threema, Wire and Element",
      desc: "SCVP vs Signal, WhatsApp, Threema Work, Wire and Element: consumer vs enterprise secure messengers, and when SCVP is not the right fit.",
      eyebrow: "Comparison",
      h1: "SCVP and other secure messengers: <em>the honest difference.</em>",
      lead: "Signal, WhatsApp, Threema, Wire and Element all encrypt conversations end to end. The difference is who controls access, where the server runs and what a company can do when a phone is lost. This is how we see SCVP’s place among them.",
      points: [
        "Signal and WhatsApp are for personal communication, with no company control over access.",
        "Threema Work, Wire and Element are enterprise platforms with administration and self-hosting options.",
        "SCVP is one-to-one calls and messaging for small, high-risk teams: a dedicated server, approval of every device, remote wipe.",
        "SCVP is not a fit if you need group chats, video or a message archive.",
      ],
      blocks: [
        { id: "consumer", h: "1. Signal and WhatsApp", p: [
          "Both encrypt messages and calls end to end with the Signal protocol and are excellent for personal communication. But they are built for people, not organisations: the account is tied to a phone number, a company has no console to approve devices, cut off a departing employee or wipe work conversations from a lost phone, and the servers belong to the service provider.",
        ]},
        { id: "enterprise", h: "2. Threema Work, Wire and Element", p: [
          "These are enterprise platforms with end-to-end encryption, an administrator console and self-hosting options (Threema OnPrem, Wire on-premises, Element built on the Matrix protocol). They support group chats and suit large organisations. Check their exact device-management capabilities with the vendors themselves — we do not compare other products feature by feature.",
        ]},
        { id: "scvp", h: "3. What sets SCVP apart", ul: [
          "<strong>A separate server for every company</strong> in both models, Hosted and Sovereign; there is no shared cloud.",
          "<strong>A new device only with the company administrator’s signature.</strong> The approval key lives in the secure chip of the administrator’s phone; neither the server, nor the vendor, nor a stolen password can approve a phone.",
          "<strong>A security code on every call</strong> (ZRTP) and app and device attestation through Apple and Google: third-party clients and emulators show in red.",
          "<strong>Remote wipe confirmed</strong> by the phone itself, a wipe PIN, Emergency mode, a policy for phones without server contact.",
          "<strong>A hash-chained audit log</strong> and alerts to the company’s Telegram bot.",
          "<strong>No history on the server:</strong> ciphertext of undelivered messages is kept for at most 7 days.",
        ]},
        { id: "not-for", h: "4. When SCVP is not the right fit", ul: [
          "You need group chats or video calls — SCVP supports one-to-one calls and messages only.",
          "You need a message archive for a regulator or court — by design there is no history on the server.",
          "You need anonymity: the server sees metadata (who talked to whom and when); SCVP protects content.",
          "You need to message customers outside the company — SCVP connects only the company’s employees.",
        ]},
      ],
      faq: [
        ["How is SCVP different from Signal?", "Signal is an excellent messenger for personal communication. SCVP is built for companies: a dedicated server, administrator approval of every device, access revocation and remote wipe of work conversations, an audit log."],
        ["Is SCVP better than Threema Work, Wire or Element?", "They are different products. They offer group chats and suit large organisations. SCVP focuses on one-to-one calls and messaging for teams where control over every device and a dedicated server are critical."],
        ["Does SCVP have group chats?", "No. SCVP supports one-to-one calls and messages with files only."],
      ],
      related: ["features", "security", "faq"],
    },
  },
};
