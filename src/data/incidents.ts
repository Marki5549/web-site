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
      "Новий пристрій не отримає доступу без коду, який вводить адміністратор. Про новий пристрій у вашому акаунті застосунок попереджає одразу.",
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
      "A new device gets no access without the code entered by the administrator. The app warns at once about a new device in your account.",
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
];

export const INCIDENTS: Record<Lang, Incident[]> = { uk: UK, en: EN };
