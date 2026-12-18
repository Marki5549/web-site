// Реальні інциденти з каналами зв'язку: що сталося, чому, і як це закрито в SCVP.
// Факти — за публічними джерелами (посилання в sources). Аналіз причин — наша оцінка.

import type { Lang } from "../i18n/ui";

export type Cause = "transit" | "carrier" | "server" | "identity" | "directory" | "device" | "history";

export interface Incident {
  id: string;
  year: string;
  org: string;
  loss: string;
  title: string;
  what: string;
  cause: string;
  causes: Cause[];
  scvp: string[];
  limit?: string;
  sources: { label: string; url: string }[];
}

export const CAUSE_LABEL: Record<Lang, Record<Cause, string>> = {
  uk: {
    transit: "немає наскрізного шифрування",
    carrier: "канал контролює оператор",
    server: "дані у відкритому вигляді на сервері",
    identity: "особу співрозмовника не підтверджено",
    directory: "відкритий довідник контактів",
    device: "новий пристрій без підтвердження",
    history: "історія листування на сервері",
  },
  en: {
    transit: "no end-to-end encryption",
    carrier: "channel controlled by the carrier",
    server: "plaintext data on the server",
    identity: "caller identity not verified",
    directory: "open contact directory",
    device: "new device without approval",
    history: "message history on the server",
  },
};

const UK: Incident[] = [
  {
    id: "salt-typhoon",
    year: "2024",
    org: "Оператори зв'язку США",
    loss: "Перехоплені дзвінки й SMS посадовців",
    title: "Salt Typhoon: зламані мережі операторів",
    what: "Пов'язана з Китаєм група проникла в мережі щонайменше восьми американських операторів, зокрема в системи законного перехоплення. Зловмисники отримали записи дзвінків абонентів, а в окремих цілей — аудіо дзвінків і тексти повідомлень. FBI і CISA публічно порадили переходити на застосунки з наскрізним шифруванням.",
    cause: "Звичайні дзвінки й SMS у мережі оператора не мають наскрізного шифрування. Хто контролює інфраструктуру — той має доступ до змісту.",
    causes: ["transit", "carrier"],
    scvp: [
      "Голос шифрується на телефоні (ZRTP/SRTP) і розшифровується лише на телефоні співрозмовника. Оператор і наш сервер бачать тільки шифротекст.",
      "Ключ кожної розмови створюється заново і звіряється кодом безпеки на обох екранах.",
    ],
    limit: "Метадані — хто, кому, коли, IP-адреси — сервер бачить. SCVP захищає зміст, а не факт зв'язку.",
    sources: [
      { label: "Help Net Security", url: "https://www.helpnetsecurity.com/2024/12/05/us-telcos-compromised-fbi-advises-use-of-encrypted-communications/" },
      { label: "Fast Company", url: "https://www.fastcompany.com/91240559/encrypted-messaging-apps-during-cyberattack-telecom-hack-china-salt-typhoon-how-to-protect-yourself-consumers" },
    ],
  },
  {
    id: "teleMessage",
    year: "2025",
    org: "TeleMessage / держслужбовці США",
    loss: "≈410 ГБ даних з архівного сервера",
    title: "TeleMessage: «захищений» месенджер з відкритим архівом",
    what: "Модифікований клієнт Signal (TM SGNL), яким користувалися американські посадовці, копіював повідомлення на архівний сервер постачальника. Сервер зламали двічі за два дні, згодом дані з нього опублікували.",
    cause: "Наскрізне шифрування закінчувалося на архівному сервері: там повідомлення зберігалися у відкритому вигляді. Злам сервера дорівнював доступу до листування.",
    causes: ["server", "history"],
    scvp: [
      "Сервер SCVP не зберігає історію листування. Він тримає лише шифротекст ще не доставлених повідомлень — не довше 7 днів.",
      "Ключів змісту на сервері немає, тому злам сервера не розкриває розмови.",
      "Це можна перевірити самостійно: «Перевірка шифрування» в порталі показує, що в черзі лише шифротекст.",
    ],
    limit: "Якщо вашій організації потрібен юридичний архів листування, SCVP його свідомо не веде.",
    sources: [
      { label: "Micah Lee — аналіз TM SGNL", url: "https://micahflee.com/despite-misleading-marketing-israeli-company-telemessage-used-by-trump-officials-can-access-plaintext-chat-logs/" },
      { label: "Micah Lee — публікація DDoSecrets", url: "https://micahflee.com/ddosecrets-publishes-410-gb-of-heap-dumps-hacked-from-telemessages-archive-server/" },
    ],
  },
  {
    id: "arup",
    year: "2024",
    org: "Arup, Гонконг",
    loss: "≈ 25 млн доларів США",
    title: "Arup: відеодзвінок, де всі учасники були підробкою",
    what: "Співробітник фінансового відділу взяв участь у відеоконференції з «фінансовим директором» і «колегами». Усі вони були згенеровані deepfake з публічних відео. За їхніми вказівками співробітник здійснив 15 переказів на п'ять рахунків.",
    cause: "Канал дозволяв будь-кому з'явитися на дзвінку під чужим ім'ям і обличчям. Особу учасників технічно ніщо не підтверджувало.",
    causes: ["identity", "directory"],
    scvp: [
      "Дзвонити в SCVP можуть лише співробітники вашої компанії з пристроїв, які підтвердив адміністратор.",
      "Кожен дзвінок показує код безпеки і статус пристрою співрозмовника. Сторонній клієнт отримує червоне попередження, мікрофон закритий до перевірки.",
    ],
    limit: "Якщо зловмисник заволодів розблокованим підтвердженим телефоном співробітника, захищають PIN застосунку, відкликання і віддалене стирання.",
    sources: [
      { label: "CNN", url: "https://edition.cnn.com/2024/05/16/tech/arup-deepfake-scam-loss-hong-kong-intl-hnk" },
    ],
  },
  {
    id: "ferrari",
    year: "2024",
    org: "Ferrari",
    loss: "Втрат уникнули завдяки одній людині",
    title: "Ferrari: голос CEO, згенерований ШІ",
    what: "Керівнику Ferrari написали в WhatsApp від імені CEO Бенедетто Віньї — з невідомого номера й з іншим фото профілю. Потім подзвонили: голос і акцент CEO відтворили за допомогою ШІ. Від нього вимагали термінову конфіденційну фінансову операцію. Атаку зупинило особисте запитання, на яке шахрай не зміг відповісти.",
    cause: "Публічний месенджер приймає повідомлення й дзвінки з будь-якого номера. Ім'я й фото профілю нічого не гарантують.",
    causes: ["identity", "directory"],
    scvp: [
      "Довідник SCVP — це лише співробітники вашої компанії, заведені адміністратором. Повідомлення «з нового номера» в SCVP не буває.",
      "Новий пристрій співрозмовника позначається попередженням і вимагає звірки коду.",
    ],
    sources: [
      { label: "The Drive", url: "https://www.thedrive.com/news/ferrari-thwarted-an-ai-deepfake-scammer-posing-as-its-ceo-with-an-age-old-trick" },
      { label: "Jalopnik", url: "https://jalopnik.com/ferrari-exec-nearly-duped-by-deepfake-voice-of-ceo-bene-1851608088" },
    ],
  },
  {
    id: "ss7-o2",
    year: "2017",
    org: "Клієнти банків, O2 Німеччина",
    loss: "Кошти виведено з банківських рахунків",
    title: "SS7: SMS-коди перехоплено в мережі оператора",
    what: "Зловмисники отримали логіни до онлайн-банкінгу через фішинг і банківських троянів. Потім через вразливість протоколу SS7 перенаправили на себе SMS з одноразовими кодами й підтвердили перекази з рахунків клієнтів.",
    cause: "SMS і номер телефону — канал, який контролює оператор, а не ви. Код у SMS можна перехопити в мережі.",
    causes: ["carrier", "transit"],
    scvp: [
      "Вхід у SCVP не прив'язаний ні до SMS, ні до номера телефону.",
      "Новий пристрій отримує доступ лише після схвалення адміністратором у застосунку: він звіряє код з працівником і підписує схвалення ключем у захищеному чипі свого телефона.",
      "Повідомлення й дзвінки не проходять мережею оператора у відкритому вигляді.",
    ],
    limit: "SCVP не замінює банківську автентифікацію. Він прибирає SMS і мережу оператора з вашого корпоративного зв'язку.",
    sources: [
      { label: "BankInfoSecurity", url: "https://www.bankinfosecurity.com/bank-account-hackers-used-ss7-to-intercept-security-codes-a-9893" },
      { label: "Finextra", url: "https://www.finextra.com/newsarticle/30523/hackers-exploit-ss7-telco-flaw-to-raid-german-bank-accounts" },
    ],
  },
  {
    id: "signalgate",
    year: "2025",
    org: "Рада нацбезпеки США",
    loss: "Деталі військової операції в руках журналіста",
    title: "Signalgate: сторонню людину додали в робочий чат",
    what: "Радник з нацбезпеки США помилково додав головного редактора The Atlantic до групового чату в Signal, де посадовці обговорювали удари по хуситах у Ємені. Редактор отримав деталі операції ще до її початку, згодом листування опублікували.",
    cause: "Месенджер загального призначення: у розмову можна додати будь-який номер, а адресна книга змішує робочі й особисті контакти.",
    causes: ["directory"],
    scvp: [
      "Співрозмовником у SCVP може бути лише співробітник вашої компанії. Сторонньої людини в довіднику немає — додати її до розмови неможливо.",
      "Адміністратор може обмежити довідник режимом «лише додані за номером».",
    ],
    limit: "SCVP не завадить співробітнику переказати інформацію поза системою.",
    sources: [
      { label: "Mediaite", url: "https://www.mediaite.com/news/trump-natsec-adviser-accidentally-added-the-atlantics-jeffrey-goldberg-to-a-group-chat-about-secret-war-plans" },
    ],
  },
  {
    id: "vaza-jato",
    year: "2019",
    org: "Суддя і прокурори, Бразилія",
    loss: "Роки листування опубліковано в пресі",
    title: "Vaza Jato: злам Telegram і злив хмарної історії",
    what: "Зловмисник отримав доступ до Telegram судді Сержіу Моро й прокурорів антикорупційної операції «Автомийка». Їхнє листування передали журналістам і опублікували, що спричинило політичний скандал і сумніви щодо судових процесів.",
    cause: "Історія розмов зберігалася в хмарі месенджера, а новий сеанс відкривався без підтвердження третьою стороною. За даними преси, частина акаунтів не мала двоетапної перевірки.",
    causes: ["history", "device"],
    scvp: [
      "Історії листування на сервері немає: новий пристрій отримує порожню історію.",
      "Новий пристрій не отримає доступу без схвалення адміністратором у застосунку. Про новий пристрій у вашому акаунті застосунок попереджає одразу.",
      "Відкликання пристрою і стирання даних — з порталу, за секунди.",
    ],
    sources: [
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Vaza_Jato" },
      { label: "Tecnoblog", url: "https://tecnoblog.net/293880/vazamento-mensagens-telegram-sergio-moro-deltan-dallagnol/" },
    ],
  },
  {
    id: "uber",
    year: "2022",
    org: "Uber",
    loss: "Доступ до внутрішніх систем і корпоративного чату",
    title: "Uber: вкрадений пароль і корпоративний чат",
    what: "Зловмисник купив корпоративний пароль підрядника, а потім засипав його запитами на підтвердження входу, доки той не погодився. Отримав доступ до внутрішніх систем, зокрема Slack, і сам оголосив про злам у корпоративному чаті.",
    cause: "Пароля й одного натискання «Підтвердити» вистачило для входу з чужого пристрою. Корпоративний чат зберігав історію на сервері.",
    causes: ["device", "history"],
    scvp: [
      "Пароля недостатньо: новий пристрій потребує схвалення адміністратором у застосунку, після звірки коду з працівником. Викрадений пароль від порталу схвалити телефон теж не дозволяє.",
      "Навіть маючи доступ до сервера, зловмисник не отримає історії листування — її там немає, ключі лише на телефонах.",
    ],
    sources: [
      { label: "Appsecco", url: "https://appsecco.com/blog/how-was-uber-hacked-and-what-can-we-learn-from-the-incident" },
    ],
  },
  {
    id: "wpp",
    year: "2024",
    org: "WPP",
    loss: "Спроба зупинена співробітниками",
    title: "WPP: CEO «з'явився» в нараді — з клонованим голосом",
    what: "Шахраї створили акаунт WhatsApp з публічним фото CEO WPP Марка Ріда і через нього призначили нараду в Microsoft Teams з керівником одного з агентств. На нараді використали клон голосу й відео з YouTube, а в чаті наради писали від імені Ріда. Мета — змусити відкрити «новий бізнес» і отримати гроші й особисті дані.",
    cause: "Акаунт у публічному месенджері може створити будь-хто з будь-яким ім'ям і фото, а нараду — призначити будь-кому. Особу організатора технічно ніщо не підтверджувало.",
    causes: ["identity", "directory"],
    scvp: [
      "У SCVP немає «нових акаунтів» керівника: користувачів заводить лише адміністратор компанії, а кожен їхній телефон підписано ключем адміністратора.",
      "У кожному дзвінку — код перевірки на обох екранах і статус пристрою співрозмовника.",
    ],
    limit: "SCVP не захищає зовнішні канали — пошту, відеонаради з партнерами, соцмережі.",
    sources: [
      { label: "TechRadar", url: "https://techradar.com/pro/security/top-wpp-advertising-executive-hit-by-scammers-using-voice-cloning-attack" },
      { label: "MediaPost", url: "https://www.mediapost.com/publications/article/396001/wpps-read-subject-of-deepfake-scam-using-gen-ai.html" },
    ],
  },
  {
    id: "lastpass",
    year: "2024",
    org: "LastPass",
    loss: "Атаку розпізнав співробітник",
    title: "LastPass: дзвінки й голосові з deepfake-голосом CEO",
    what: "Співробітник LastPass отримав у WhatsApp дзвінки, повідомлення й голосове від «CEO Карима Туби» — голос згенерували за допомогою ШІ. Співробітник не повівся: компанія з керівником через WhatsApp не працює, а звернення надійшли в неробочий час.",
    cause: "Публічний месенджер дозволяє будь-кому написати й подзвонити від будь-якого імені. Захистила лише пильність людини.",
    causes: ["identity", "directory"],
    scvp: [
      "Довідник SCVP — лише співробітники вашої компанії. Повідомлення від стороннього акаунта «під керівника» в SCVP прийти не може.",
      "Робочий канал один і відомий усім: якщо «керівник» пише деінде, це вже сигнал.",
    ],
    sources: [
      { label: "SC Media", url: "https://scmagazine.com/news/lastpass-thwarts-attempt-to-deceive-employee-with-deepfake-audio" },
      { label: "TechSpot", url: "https://www.techspot.com/news/102667-hackers-attempted-trick-lastpass-employee-cloned-voice-ceo.html" },
    ],
  },
  {
    id: "energy-2019",
    year: "2019",
    org: "Енергокомпанія, Велика Британія",
    loss: "220 000 євро",
    title: "Голос керівника материнської компанії, згенерований ШІ",
    what: "Керівнику британської енергокомпанії подзвонив «керівник німецької материнської компанії» і попросив терміново переказати 220 000 євро постачальнику в Угорщині. Голос, акцент і манеру мовлення відтворили за допомогою ШІ. Гроші переказали; підозра виникла лише після третього дзвінка з австрійського номера.",
    cause: "Звичайний телефонний дзвінок: номер і голос нічого не підтверджують, а перевірити, хто насправді на лінії, неможливо.",
    causes: ["identity", "carrier"],
    scvp: [
      "Дзвінки всередині компанії — лише з пристроїв, які підтвердив адміністратор. Кожен дзвінок показує код перевірки і статус пристрою співрозмовника.",
      "Політика компанії може бути простою: фінансові доручення голосом — лише через SCVP.",
    ],
    limit: "SCVP охоплює зв'язок усередині компанії. Доручення від зовнішніх партнерів треба перевіряти окремо.",
    sources: [
      { label: "Sophos", url: "https://www.sophos.com/en-us/blog/scammers-deepfake-ceos-voice-to-talk-underling-into-243000-transfer" },
      { label: "Dark Reading", url: "https://www.darkreading.com/risk/cybercriminals-impersonate-chief-execs-voice-with-ai-software/d/d-id/1335722" },
    ],
  },
  {
    id: "nhs-lanarkshire",
    year: "2023",
    org: "NHS Lanarkshire, Шотландія",
    loss: "Офіційна догана регулятора (ICO)",
    title: "NHS: дані пацієнтів у групі WhatsApp",
    what: "З квітня 2020 до квітня 2022 року 26 працівників мали доступ до групи WhatsApp, куди понад 500 разів вносили дані пацієнтів — імена, телефони, адреси. До групи помилково додали сторонню людину. Регулятор ICO виніс догану: месенджер не був схвалений для даних пацієнтів, політики й оцінки ризиків не було.",
    cause: "Особистий месенджер на особистих телефонах: організація не бачила й не контролювала, хто в групі і на яких пристроях дані.",
    causes: ["directory", "device"],
    scvp: [
      "Співрозмовниками можуть бути лише працівники вашої організації — сторонню людину додати неможливо.",
      "Кожен телефон схвалює адміністратор; при звільненні чи втраті телефону доступ відкликається, а робочі дані стираються.",
    ],
    limit: "SCVP — канал зв'язку, а не медична інформаційна система. Групових чатів у SCVP немає — лише розмови один-на-один.",
    sources: [
      { label: "ICO", url: "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/07/ico-reprimands-nhs-lanarkshire-for-sharing-patient-data-via-whatsapp" },
      { label: "The Register", url: "https://www.theregister.com/2023/08/03/nhs_ico_warning/" },
    ],
  },
  {
    id: "vastaamo",
    year: "2020",
    org: "Vastaamo, Фінляндія",
    loss: "Записи психотерапії ≈ 33 000 пацієнтів",
    title: "Vastaamo: нотатки психотерапевтів — у руках шантажиста",
    what: "Зловмисник викрав базу мережі психотерапевтичних центрів: дані й записи сеансів десятків тисяч пацієнтів. Потім шантажував і сам центр, і кожного пацієнта, вимагаючи 200–500 євро, а частину записів опублікував. У 2024 році суд засудив його до 6 років і 3 місяців ув'язнення; колишнього CEO центру раніше засудили умовно за порушення захисту даних.",
    cause: "Найчутливіші записи зберігалися на сервері у вигляді, придатному для читання тим, хто отримав доступ до бази.",
    causes: ["server", "history"],
    scvp: [
      "Сервер SCVP не зберігає історію листування: розмови лишаються лише на телефонах, зашифровані.",
      "Навіть повний доступ до сервера не дає змісту — ключів шифрування на ньому немає.",
    ],
    limit: "SCVP не замінює захищену медичну систему для зберігання записів — він захищає листування й дзвінки.",
    sources: [
      { label: "The Register", url: "https://www.theregister.com/2024/04/30/finnish_psychotherapy_center_crook_sentenced" },
      { label: "Malwarebytes", url: "https://www.malwarebytes.com/blog/news/2024/05/psychotherapy-practice-hacker-gets-jail-time-after-extorting-patients-publishing-personal-therapy-notes-online" },
    ],
  },
  {
    id: "grubman",
    year: "2020",
    org: "Grubman Shire Meiselas & Sacks, США",
    loss: "≈ 756 ГБ документів клієнтів",
    title: "Юрфірма зірок: контракти й листування клієнтів у вимагачів",
    what: "Група REvil зламала нью-йоркську юрфірму, що представляє музикантів і акторів, і заявила про викрадення близько 756 ГБ: контракти, NDA, листування, телефони й адреси клієнтів. Фірма відмовилась платити, і зловмисники опублікували частину документів одного з клієнтів.",
    cause: "Листування і документи клієнтів зберігалися на серверах фірми у вигляді, доступному тому, хто в них проник.",
    causes: ["server", "history"],
    scvp: [
      "Розмови юристів між собою не лежать на сервері: SCVP передає лише шифротекст і не зберігає історії.",
      "Ключі шифрування — лише на телефонах співрозмовників, а не на сервері фірми чи постачальника.",
    ],
    limit: "SCVP не захищає пошту, файлові сервери й системи документообігу фірми.",
    sources: [
      { label: "Variety", url: "https://variety.com/2020/digital/news/law-firm-hacked-clients-lady-gaga-bruce-springsteen-1234603831" },
      { label: "Dark Reading", url: "https://www.darkreading.com/attacks-breaches/a-list-celebrity-law-firm-confirms-cyberattack/d/d-id/1337791" },
    ],
  },
  {
    id: "dark-basin",
    year: "2020",
    org: "Тисячі цілей у світі",
    loss: "Зламані облікові записи журналістів, НУО, фінансистів",
    title: "Dark Basin: хакери за наймом і приватні розслідувачі",
    what: "Citizen Lab виявила групу хакерів за наймом, що роками атакувала тисячі людей і сотні організацій на шести континентах — фішингом викрадала паролі до пошти й інших облікових записів. Дослідники з високою впевненістю пов'язали її з індійською компанією BellTroX. За даними Reuters, такі компанії зазвичай наймають приватні розслідувачі в інтересах конкурентів чи політичних опонентів.",
    cause: "Для доступу до облікового запису вистачало викраденого пароля: новий пристрій ніхто не підтверджував.",
    causes: ["device"],
    scvp: [
      "Пароля до SCVP недостатньо: новий телефон працює лише після схвалення адміністратором, який звіряє код з працівником і підписує схвалення ключем у захищеному чипі свого телефона.",
      "Про новий пристрій у вашому акаунті й в акаунтах колег застосунок попереджає одразу.",
    ],
    limit: "SCVP не захищає вашу пошту й інші облікові записи — лише зв'язок усередині компанії.",
    sources: [
      { label: "Citizen Lab", url: "https://citizenlab.ca/2020/06/dark-basin-uncovering-a-massive-hack-for-hire-operation/" },
      { label: "CBC / Reuters", url: "https://www.cbc.ca/1.5604376" },
    ],
  },
];

const EN: Incident[] = [
  {
    ...UK[0],
    org: "US telecom carriers",
    loss: "Officials’ calls and texts intercepted",
    title: "Salt Typhoon: carrier networks compromised",
    what: "A China-linked group breached at least eight US carriers, including lawful-intercept systems. The attackers obtained subscribers’ call records and, for selected targets, call audio and text messages. The FBI and CISA publicly advised moving to end-to-end encrypted apps.",
    cause: "Ordinary calls and SMS have no end-to-end encryption inside a carrier network. Whoever controls the infrastructure can reach the content.",
    scvp: [
      "Voice is encrypted on the phone (ZRTP/SRTP) and decrypted only on the other party’s phone. The carrier and our server see only ciphertext.",
      "Each conversation gets a fresh key, verified by a security code on both screens.",
    ],
    limit: "Metadata — who, whom, when, IP addresses — is visible to the server. SCVP protects content, not the fact of communication.",
  },
  {
    ...UK[1],
    org: "TeleMessage / US officials",
    loss: "≈410 GB of data from the archive server",
    title: "TeleMessage: a “secure” messenger with an open archive",
    what: "A modified Signal client (TM SGNL) used by US officials copied messages to the vendor’s archive server. The server was breached twice in two days, and its data was later published.",
    cause: "End-to-end encryption ended at the archive server, where messages were stored in plaintext. Breaching the server meant access to the conversations.",
    scvp: [
      "The SCVP server keeps no message history. It holds only ciphertext of undelivered messages — for no more than 7 days.",
      "There are no content keys on the server, so a server breach does not expose conversations.",
      "You can check this yourself: the portal’s Encryption check shows the queue holds only ciphertext.",
    ],
    limit: "If your organisation needs a legal archive of messages, SCVP deliberately does not keep one.",
  },
  {
    ...UK[2],
    org: "Arup, Hong Kong",
    loss: "≈ US$25 million",
    title: "Arup: a video call where every participant was fake",
    what: "A finance employee joined a video conference with the “CFO” and “colleagues”. All of them were deepfakes built from public footage. Following their instructions, the employee made 15 transfers to five accounts.",
    cause: "The channel let anyone appear on a call under someone else’s name and face. Nothing technically verified who the participants were.",
    scvp: [
      "In SCVP, only your company’s employees can call — and only from devices approved by the administrator.",
      "Every call shows a security code and the status of the other device. A third-party client triggers a red warning, and the microphone stays closed until verification.",
    ],
    limit: "If an attacker holds an employee’s unlocked, approved phone, the app PIN, revocation and remote wipe are the defence.",
  },
  {
    ...UK[3],
    org: "Ferrari",
    loss: "Losses avoided thanks to one person",
    title: "Ferrari: a CEO voice generated by AI",
    what: "A Ferrari executive received WhatsApp messages in the name of CEO Benedetto Vigna — from an unknown number with a different profile photo. Then came a call: the CEO’s voice and accent were cloned with AI. The caller pushed for an urgent, confidential financial transaction. A personal question the impostor could not answer stopped the attack.",
    cause: "A public messenger accepts messages and calls from any number. A name and profile photo guarantee nothing.",
    scvp: [
      "The SCVP directory contains only your company’s employees, created by the administrator. There is no such thing as a message “from a new number”.",
      "A contact’s new device is flagged with a warning and requires code verification.",
    ],
  },
  {
    ...UK[4],
    org: "Bank customers, O2 Germany",
    loss: "Money withdrawn from bank accounts",
    title: "SS7: SMS codes intercepted in the carrier network",
    what: "Attackers obtained online-banking logins through phishing and banking trojans. They then abused the SS7 protocol to redirect SMS one-time codes to themselves and confirmed transfers from customers’ accounts.",
    cause: "SMS and the phone number are a channel controlled by the carrier, not by you. An SMS code can be intercepted in the network.",
    scvp: [
      "Signing in to SCVP is tied neither to SMS nor to a phone number.",
      "A new device gets access only after approval by the administrator in the app: they compare the code with the employee and sign the approval with a key in the secure chip of their phone.",
      "Messages and calls never cross the carrier network in readable form.",
    ],
    limit: "SCVP does not replace banking authentication. It removes SMS and the carrier network from your corporate communication.",
  },
  {
    ...UK[5],
    org: "US National Security Council",
    loss: "Military operation details reached a journalist",
    title: "Signalgate: an outsider added to a work chat",
    what: "The US national security adviser mistakenly added the editor-in-chief of The Atlantic to a Signal group chat where officials discussed strikes on the Houthis in Yemen. The editor received operational details before the strikes began; the chat was later published.",
    cause: "A general-purpose messenger: any number can be added to a conversation, and the address book mixes work and personal contacts.",
    scvp: [
      "In SCVP, the other party can only be an employee of your company. Outsiders are not in the directory, so they cannot be added to a conversation.",
      "The administrator can restrict the directory to “only contacts added by number”.",
    ],
    limit: "SCVP cannot stop an employee from passing information on outside the system.",
  },
  {
    ...UK[6],
    org: "Judge and prosecutors, Brazil",
    loss: "Years of messages published in the press",
    title: "Vaza Jato: Telegram breach and cloud history leak",
    what: "An attacker gained access to the Telegram accounts of judge Sergio Moro and prosecutors of the “Car Wash” anti-corruption operation. Their conversations were passed to journalists and published, causing a political scandal and doubts about the trials.",
    cause: "Conversation history was stored in the messenger’s cloud, and a new session opened without approval by a third party. According to press reports, some accounts lacked two-step verification.",
    scvp: [
      "There is no message history on the server: a new device starts with an empty history.",
      "A new device gets no access without the administrator’s approval in the app. The app warns at once about a new device in your account.",
      "Device revocation and data wipe — from the portal, in seconds.",
    ],
  },
  {
    ...UK[7],
    org: "Uber",
    loss: "Access to internal systems and company chat",
    title: "Uber: a stolen password and the company chat",
    what: "An attacker bought a contractor’s corporate password, then flooded them with sign-in approval requests until one was accepted. The attacker gained access to internal systems, including Slack, and announced the breach in the company chat.",
    cause: "A password and a single “Approve” tap were enough to sign in from someone else’s device. The company chat stored its history on the server.",
    scvp: [
      "A password is not enough: a new device needs approval by the administrator in the app, after comparing the code with the employee. A stolen portal password does not let anyone approve a phone either.",
      "Even with server access, an attacker gets no message history — it isn’t there, and the keys exist only on phones.",
    ],
  },
  {
    id: "wpp",
    year: "2024",
    org: "WPP",
    loss: "Stopped by the staff involved",
    title: "WPP: the CEO “joined” a meeting — with a cloned voice",
    what: "Scammers set up a WhatsApp account with a public photo of WPP CEO Mark Read and used it to arrange a Microsoft Teams meeting with an agency head. In the meeting they used a voice clone and YouTube footage, and wrote in the meeting chat as Read. The aim was to get the target to set up a “new business” and hand over money and personal details.",
    cause: "Anyone can create a public-messenger account with any name and photo, and invite anyone to a meeting. Nothing technically confirmed who the organiser was.",
    causes: ["identity", "directory"],
    scvp: [
      "There are no “new accounts” of the CEO in SCVP: only the company administrator creates users, and every phone of theirs is signed with the administrator’s key.",
      "Every call shows a verification code on both screens and the status of the other person’s device.",
    ],
    limit: "SCVP does not protect external channels — email, meetings with partners, social networks.",
    sources: [
      { label: "TechRadar", url: "https://techradar.com/pro/security/top-wpp-advertising-executive-hit-by-scammers-using-voice-cloning-attack" },
      { label: "MediaPost", url: "https://www.mediapost.com/publications/article/396001/wpps-read-subject-of-deepfake-scam-using-gen-ai.html" },
    ],
  },
  {
    id: "lastpass",
    year: "2024",
    org: "LastPass",
    loss: "Spotted by the employee",
    title: "LastPass: calls and voice notes with a deepfake of the CEO",
    what: "A LastPass employee received WhatsApp calls, texts and a voice note from “CEO Karim Toubba” — the voice was generated with AI. The employee did not fall for it: the company does not work with its CEO over WhatsApp, and the messages came outside working hours.",
    cause: "A public messenger lets anyone write and call under any name. Only the employee’s vigilance protected the company.",
    causes: ["identity", "directory"],
    scvp: [
      "The SCVP directory holds only your company’s employees. A message from an outside account posing as the CEO cannot arrive in SCVP.",
      "The work channel is one and known to everyone: if “the CEO” writes elsewhere, that alone is a warning sign.",
    ],
    sources: [
      { label: "SC Media", url: "https://scmagazine.com/news/lastpass-thwarts-attempt-to-deceive-employee-with-deepfake-audio" },
      { label: "TechSpot", url: "https://www.techspot.com/news/102667-hackers-attempted-trick-lastpass-employee-cloned-voice-ceo.html" },
    ],
  },
  {
    id: "energy-2019",
    year: "2019",
    org: "Energy company, UK",
    loss: "€220,000",
    title: "The parent company chief’s voice, generated with AI",
    what: "The head of a UK energy firm got a call from “the chief executive of the German parent company” asking for an urgent €220,000 transfer to a supplier in Hungary. The voice, accent and manner of speech were reproduced with AI. The money was sent; suspicion arose only on a third call from an Austrian number.",
    cause: "An ordinary phone call: neither the number nor the voice proves anything, and there is no way to check who is really on the line.",
    causes: ["identity", "carrier"],
    scvp: [
      "Calls inside the company come only from devices approved by the administrator. Every call shows a verification code and the status of the other person’s device.",
      "Company policy can be simple: financial instructions by voice — only over SCVP.",
    ],
    limit: "SCVP covers communication inside the company. Instructions from external partners need their own verification.",
    sources: [
      { label: "Sophos", url: "https://www.sophos.com/en-us/blog/scammers-deepfake-ceos-voice-to-talk-underling-into-243000-transfer" },
      { label: "Dark Reading", url: "https://www.darkreading.com/risk/cybercriminals-impersonate-chief-execs-voice-with-ai-software/d/d-id/1335722" },
    ],
  },
  {
    id: "nhs-lanarkshire",
    year: "2023",
    org: "NHS Lanarkshire, Scotland",
    loss: "A formal reprimand from the regulator (ICO)",
    title: "NHS: patient data in a WhatsApp group",
    what: "From April 2020 to April 2022, 26 staff had access to a WhatsApp group where patient data — names, phone numbers, addresses — was entered more than 500 times. An outsider was added to the group by mistake. The ICO issued a reprimand: the messenger was not approved for patient data, and there was no policy or risk assessment.",
    cause: "A personal messenger on personal phones: the organisation neither saw nor controlled who was in the group or which devices held the data.",
    causes: ["directory", "device"],
    scvp: [
      "Only your organisation’s staff can be in a conversation — adding an outsider is impossible.",
      "The administrator approves every phone; when someone leaves or loses a phone, access is revoked and work data is wiped.",
    ],
    limit: "SCVP is a communication channel, not a medical records system. There are no group chats in SCVP — one-to-one conversations only.",
    sources: [
      { label: "ICO", url: "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/07/ico-reprimands-nhs-lanarkshire-for-sharing-patient-data-via-whatsapp" },
      { label: "The Register", url: "https://www.theregister.com/2023/08/03/nhs_ico_warning/" },
    ],
  },
  {
    id: "vastaamo",
    year: "2020",
    org: "Vastaamo, Finland",
    loss: "Therapy records of ≈ 33,000 patients",
    title: "Vastaamo: psychotherapists’ notes in a blackmailer’s hands",
    what: "An attacker stole the database of a chain of psychotherapy centres: personal data and session notes of tens of thousands of patients. He then blackmailed the centre and each patient, demanding €200–500, and published part of the records. In 2024 a court sentenced him to 6 years and 3 months; the centre’s former CEO had earlier received a suspended sentence for a data protection violation.",
    cause: "The most sensitive records were stored on a server in a form readable by anyone who got into the database.",
    causes: ["server", "history"],
    scvp: [
      "The SCVP server keeps no message history: conversations stay only on the phones, encrypted.",
      "Even full access to the server yields no content — there are no encryption keys on it.",
    ],
    limit: "SCVP does not replace a secure medical system for storing records — it protects messages and calls.",
    sources: [
      { label: "The Register", url: "https://www.theregister.com/2024/04/30/finnish_psychotherapy_center_crook_sentenced" },
      { label: "Malwarebytes", url: "https://www.malwarebytes.com/blog/news/2024/05/psychotherapy-practice-hacker-gets-jail-time-after-extorting-patients-publishing-personal-therapy-notes-online" },
    ],
  },
  {
    id: "grubman",
    year: "2020",
    org: "Grubman Shire Meiselas & Sacks, USA",
    loss: "≈ 756 GB of client documents",
    title: "A law firm to the stars: client contracts and correspondence held for ransom",
    what: "The REvil group breached a New York law firm representing musicians and actors and claimed to have stolen about 756 GB: contracts, NDAs, correspondence, clients’ phone numbers and addresses. The firm refused to pay, and the attackers published part of one client’s documents.",
    cause: "Client correspondence and documents sat on the firm’s servers in a form accessible to whoever got in.",
    causes: ["server", "history"],
    scvp: [
      "Lawyers’ conversations with each other do not sit on a server: SCVP relays ciphertext only and keeps no history.",
      "Encryption keys live only on the participants’ phones — not on the firm’s or the vendor’s server.",
    ],
    limit: "SCVP does not protect the firm’s email, file servers or document management systems.",
    sources: [
      { label: "Variety", url: "https://variety.com/2020/digital/news/law-firm-hacked-clients-lady-gaga-bruce-springsteen-1234603831" },
      { label: "Dark Reading", url: "https://www.darkreading.com/attacks-breaches/a-list-celebrity-law-firm-confirms-cyberattack/d/d-id/1337791" },
    ],
  },
  {
    id: "dark-basin",
    year: "2020",
    org: "Thousands of targets worldwide",
    loss: "Accounts of journalists, NGOs and financiers compromised",
    title: "Dark Basin: hackers for hire and private investigators",
    what: "Citizen Lab uncovered a hack-for-hire group that for years targeted thousands of people and hundreds of organisations on six continents, phishing passwords to email and other accounts. Researchers linked it with high confidence to the Indian firm BellTroX. According to Reuters, such firms are usually hired by private investigators on behalf of business rivals or political opponents.",
    cause: "A stolen password was enough to get into an account: nobody approved the new device.",
    causes: ["device"],
    scvp: [
      "A password is not enough for SCVP: a new phone works only after the administrator approves it, comparing a code with the employee and signing with a key in the secure chip of their own phone.",
      "The app warns at once about a new device in your account and in colleagues’ accounts.",
    ],
    limit: "SCVP does not protect your email or other accounts — only communication inside the company.",
    sources: [
      { label: "Citizen Lab", url: "https://citizenlab.ca/2020/06/dark-basin-uncovering-a-massive-hack-for-hire-operation/" },
      { label: "CBC / Reuters", url: "https://www.cbc.ca/1.5604376" },
    ],
  },
];

export const INCIDENTS: Record<Lang, Incident[]> = { uk: UK, en: EN };
