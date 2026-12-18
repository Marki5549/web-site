// 17.12, перероблено 18.12: інтерактивне демо SCVPPhone і порталу адміністратора (/demo/).
// Вигляд звірено з кодом: застосунок — SCVPPhone/Views (Theme.swift, ContactsView, ContactRowView, ChatView,
// CallView, SettingsView, Admin/AdminModeView, SetupView), портал — client-portal/src (Layout, ui, Devices,
// Users, Journal, Emergency, Overview, ServerStatus). Усе вигадане і живе в пам'яті сторінки: жодних запитів
// на сервер. Телефон і портал малюються з одного стану, тож дія в порталі одразу видна на телефоні.

type Lang = "uk" | "en";
type MsgState = "sending" | "sent" | "delivered" | "read";
interface Msg { id: string; out: boolean; text: string; time: string; state?: MsgState }
interface Person { id: string; name: string; code: string; tags: string[]; online: boolean; verified: boolean }
type DevStatus = "ACTIVE" | "PENDING" | "REVOKED";
interface Device {
  id: string; who: string; platform: "iOS" | "Android"; model: string; status: DevStatus;
  added: string; seen: string; self?: boolean; admin?: boolean; wipe?: "pending" | "done";
}
interface LogRow { t: string; actor: string; text: string; details: string; hash: string; alarm?: boolean }
type Screen = "main" | "chat" | "settings" | "admin" | "adminReq";
type PTab = "overview" | "server" | "users" | "devices" | "keys" | "journal" | "notify" | "verify" | "emergency";
interface Call { who: string; dir: "out" | "in"; phase: "dialing" | "ringing" | "incoming" | "zrtp" | "active" | "ended"; start: number; sas: "wait" | "ok" | "bad"; speaker: boolean }

const L = {
  uk: {
    firm: "Приклад і партнери", firmId: "example-partners",
    me: "Марта Гнатюк", meCode: "1001", admin: "Ольга Демченко", adminMail: "o.demchenko@example.com",
    secure: "Secure session active", name: "Name", number: "Number", license: "License", valid: "Valid until", connection: "Connection", company: "Company",
    validDate: "18.12.2027", secureBadge: "Secure",
    search: "Пошук", chats: "Чати", contacts: "Контакти", call: "CALL",
    yesterday: "вчора", missed: "Пропущений виклик", today: "Сьогодні", yesterdayCap: "Вчора",
    online: "у мережі", recently: "нещодавно в мережі",
    verified: "ПЕРЕВІРЕНО", notVerified: "НЕ ПЕРЕВІРЕНО",
    write: "Повідомлення",
    st: { sending: "надсилається…", sent: "надіслано", delivered: "доставлено", read: "прочитано" } as Record<MsgState, string>,
    hidden: "Приховане повідомлення. Торкніться, щоб показати",
    settings: "Налаштування", account: "АКАУНТ", encH: "ШИФРУВАННЯ ДАНИХ НА ПРИСТРОЇ", lockH: "БЛОКУВАННЯ ЗАСТОСУНКУ", zsH: "ZERO SIGHT",
    basic: "Базовий захист",
    encP: "Листування, ключі шифрування чату та історія дзвінків зберігаються на пристрої зашифрованими. Скопіювати й прочитати ці файли без ключа неможливо.",
    lockT: "Блокування PIN-кодом або паролем",
    lockP: "Застосунок вимагає PIN-код при запуску та після згортання.",
    duress: "PIN видалення", duressP: "Окремий PIN, який замість відкриття застосунку мовчки видаляє всі його дані.", off: "вимкнено",
    zsChatP: "Текст повідомлень, прев'ю в списку чатів і поле вводу показуються розмитими смугами: видно лише, де і скільки написано, час і статуси. Торкніться повідомлення, щоб прочитати, ще раз — щоб сховати. Око біля поля вводу показує набраний текст.",
    zsKeysP: "Замість системної клавіатури — клавіатура SCVP: системна й сторонні клавіатури не отримують жодного символу. Клавіші трохи переставлені й зсунуті, символи ледь видно. ⤨ — перемішати клавіші, ◐ — змінити контраст.",
    adminMode: "Режим адміністратора", requests: (n: number) => `ЗАПИТИ (${n})`, devicesH: "ПРИСТРОЇ",
    kindNew: "новий", zeroOf: "0 з 1", noRequests: "Нових запитів немає",
    approvedUntil: "підтверджено до 18.12.2027", stRevoked: "відкликано", stPending: "очікує",
    request: "Запит", askCode: (w: string) => `Попросіть ${w} показати код на екрані свого телефона — особисто або голосом у дзвінку, якщо впізнаєте голос. Код має збігтися повністю. Не підтверджуйте, якщо вам продиктували код у повідомленні.`,
    approve: "Код збігається — підтвердити", mismatch: "Код не збігається", reject: "Відхилити",
    approved: "Підтверджено. Колеги довірятимуть цьому пристрою.", rejected: "Запит відхилено.",
    faceId: "Face ID", signing: "Підпис ключем із захищеного чипа",
    callOut: (n: string) => `Дзвінок ${n}…`, ringing: "Дзвонить…", incoming: "Вхідний дзвінок", ended: "Дзвінок завершено",
    talk: "Розмова", zrtp: "Зашифровано (ZRTP)", zrtpWait: "Встановлюємо шифрування…", sasH: "КОД ПЕРЕВІРКИ",
    sasP: "Порівняйте код зі співрозмовником вголос", sasOk: "З'єднання захищено", sasBad: "Коди не збіглися — завершіть дзвінок",
    sasNo: "Не збігається", sasYes: "Збігається", decline: "Відхилити", accept: "Прийняти",
    revokedMsg: "Доступ з цього пристрою відкликано адміністратором.", platform: "Secure Corporate Voice Platform",
    url: "URL", companyId: "Company identifier", userCode: "User Code", password: "Password", cont: "Continue",
    // портал
    portal: "Портал адміністратора", logout: "Вийти",
    nav: [["overview", "Огляд"], ["server", "Стан сервера"], ["users", "Користувачі"], ["devices", "Пристрої"], ["keys", "Ключі адміністратора"], ["journal", "Журнал дій"], ["notify", "Сповіщення"], ["verify", "Перевірка шифрування"], ["emergency", "Тривога"]] as [PTab, string][],
    pill: { ACTIVE: "Активний", PENDING: "Очікує підтвердження", REVOKED: "Відкликаний" } as Record<DevStatus, string>,
    filters: [["", "Усі"], ["PENDING", "Очікують"], ["ACTIVE", "Активні"], ["REVOKED", "Відкликані"]] as [string, string][],
    devSub: (a: number) => `Активні: ${a} з 10 дозволених.`,
    colUser: "Користувач", colPlat: "Платформа", colStatus: "Статус", colAdded: "Додано", colSeen: "Остання активність", colAct: "Дії",
    revoke: "Відкликати", restore: "Відновити", del: "Видалити", rejectBtn: "Відхилити",
    awaitAdmin: "Очікує підпису адміністратора в застосунку (0 з 1)",
    awaitHint: "Підтверджують лише адміністратори у своєму застосунку: маленька кнопка внизу праворуч.",
    adminDev: "Пристрій адміністратора (ключ компанії)", approvedLine: "Підтверджено адміністратором до 18.12.2027",
    wipePending: "Очікує стирання даних", wipeDone: (t: string) => `Дані стерто ${t}`, demoPhone: "телефон у демо",
    revokeH: "Відкликати пристрій",
    revokeP: (w: string) => `Пристрій ${w} втратить доступ до дзвінків і чату. Інші пристрої цього користувача продовжать працювати.`,
    wipeT: "Також стерти всі дані застосунку на телефоні", wipeT2: "(листування, файли, ключі).",
    wipeHint: "Android — зазвичай за секунди, якщо телефон у мережі; iPhone — щойно застосунок буде відкрито. Вимкнений або офлайн телефон отримає команду, коли вийде в мережу.",
    restoreNote: "Доступ можна буде відновити пізніше (стерті дані не відновлюються).",
    totp: "Код 2FA з застосунку-автентифікатора", totpDemo: "У демо підійдуть будь-які 6 цифр.",
    cancel: "Скасувати", revokeWipeBtn: "Відкликати і стерти",
    usersSub: (n: number) => `Усього: ${n}`, colName: "Ім'я", colCode: "Код", colTags: "Мітки", colDevs: "Пристрої", colAdmin: "Адміністратор у застосунку",
    yes: "так",
    journalSub: "Кожен запис містить хеш попереднього: зміну чи видалення окремого запису покаже кнопка «Перевірити».",
    integrity: "Цілісність журналу", check: "Перевірити", chainOk: (n: number) => `Ланцюжок цілий. Записів: ${n}; жоден не змінено й не видалено.`,
    portalActs: "Дії в порталі",
    actor: { admin: "Адміністратор", app: "Адміністратор у застосунку", system: "Система" },
    aCreate: "Компанію створено", aApprove: "Пристрій підтверджено", aReject: "Запит на пристрій відхилено",
    aRevoke: "Пристрій відкликано", aRevokeWipe: "Пристрій відкликано зі стиранням даних", aWiped: "Телефон підтвердив стирання даних",
    aRestore: "Доступ пристрою відновлено", aEmergency: "ТРИВОГА: відкликано всі пристрої", aEmergencyWipe: "ТРИВОГА: відкликано всі пристрої зі стиранням",
    emSub: "Екстрені дії на випадок компрометації: втрата кількох телефонів, звільнення, підозра на несанкціонований доступ.",
    emWarn: "Ці дії стосуються усіх пристроїв компанії одразу. Для одного телефона використовуйте «Відкликати» на сторінці «Пристрої» — там теж можна стерти дані.",
    emModes: [
      ["revoke", "Відкликати всі пристрої", "Забирає доступ до дзвінків і чату в усіх пристроїв компанії. Дані на телефонах лишаються."],
      ["wipe", "Відкликати і стерти дані на телефонах", "Те саме, що й відкликання, плюс команда кожному телефону стерти всі дані застосунку."],
    ] as [string, string, string][],
    emApply: (n: number, c: string) => `Буде застосовано до ${n} пристр. компанії «${c}».`,
    emType: (c: string) => `Щоб підтвердити, введіть назву компанії: ${c}`,
    emDone: (n: number) => `Відкликано пристроїв: ${n}. Дія записана в журнал.`,
    result: "Результат",
    ovLicense: "Ліцензія", ovActive: "Активні пристрої", ovFree: (n: number) => `Вільних місць: ${n}. Ліміт встановлює постачальник.`,
    ovCompany: "Компанія", ovName: "Назва", ovId: "Ідентифікатор для входу в застосунок", ovUsers: "Користувачів",
    ovDevices: "Пристрої", ovPending: "Очікують підтвердження", ovRevoked: "Відкликані",
    srvGeneral: "Загальне", srvUptime: "Працює без перезавантаження", srvUptimeV: "23 дн 4 год", srvServices: "Служби", works: "Працює",
    srvGroups: [["Дзвінки", ["SIP-проксі", "Медіа-релей", "База даних"]], ["Чат", ["Чат-сервер", "Сервер чат-кімнат", "Сервер ключів шифрування", "Сервер файлів", "База даних чату"]], ["Система", ["Веб-сервер", "Захист від перебору паролів"]]] as [string, string[]][],
    keysSub: "Пристрої працівників підтверджують адміністратори у своєму застосунку — підписом ключа, який зберігається в захищеному чипі їхнього телефона.",
    keysList: "Адміністратори в застосунку", keyCode: "Код ключа",
    notifySub: "Події вашої системи — у ваш Telegram у реальному часі, плюс незалежний сторож, який сповістить, якщо сервер замовкне.",
    notifyItems: ["1. Telegram", "2. Що надсилати", "3. Незалежний сторож (healthchecks.io)"],
    verifySub: "Запишіть реальний трафік сервера і переконайтеся, що дзвінки й повідомлення проходять лише в зашифрованому вигляді.",
    verifyItems: ["1. Швидка перевірка", "2. Повідомлення чату на сервері", "3. Запис трафіку для самостійного аналізу (Wireshark)"],
    demoShort: "У демо цей розділ показано скорочено.",
  },
  en: {
    firm: "Example & Partners", firmId: "example-partners",
    me: "Marta Hnatiuk", meCode: "1001", admin: "Olha Demchenko", adminMail: "o.demchenko@example.com",
    secure: "Secure session active", name: "Name", number: "Number", license: "License", valid: "Valid until", connection: "Connection", company: "Company",
    validDate: "18.12.2027", secureBadge: "Secure",
    search: "Search", chats: "Chats", contacts: "Contacts", call: "CALL",
    yesterday: "yesterday", missed: "Missed call", today: "Today", yesterdayCap: "Yesterday",
    online: "online", recently: "recently online",
    verified: "VERIFIED", notVerified: "NOT VERIFIED",
    write: "Message",
    st: { sending: "sending…", sent: "sent", delivered: "delivered", read: "read" } as Record<MsgState, string>,
    hidden: "Hidden message. Tap to show",
    settings: "Settings", account: "ACCOUNT", encH: "ON-DEVICE DATA ENCRYPTION", lockH: "APP LOCK", zsH: "ZERO SIGHT",
    basic: "Standard protection",
    encP: "Messages, chat encryption keys and call history are stored on the device encrypted. Copying these files gives nothing without the key.",
    lockT: "Lock with a PIN or password",
    lockP: "The app asks for the PIN at launch and after it goes to the background.",
    duress: "Wipe PIN", duressP: "A separate PIN that silently deletes all app data instead of opening the app.", off: "off",
    zsChatP: "Message text, chat list previews and the input field are shown as blurred bars: only where and how much is written, the time and statuses are visible. Tap a message to read it, tap again to hide it. The eye next to the field shows what you typed.",
    zsKeysP: "The SCVP keyboard instead of the system one: system and third-party keyboards receive no characters. Keys are slightly swapped and shifted, characters barely visible. ⤨ shuffles the keys, ◐ changes the contrast.",
    adminMode: "Administrator mode", requests: (n: number) => `REQUESTS (${n})`, devicesH: "DEVICES",
    kindNew: "new", zeroOf: "0 of 1", noRequests: "No new requests",
    approvedUntil: "approved until 18.12.2027", stRevoked: "revoked", stPending: "pending",
    request: "Request", askCode: (w: string) => `Ask ${w} to show the code on their phone’s screen — in person, or by voice in a call if you recognise the voice. The code must match completely. Do not approve if the code was dictated in a message.`,
    approve: "Code matches — approve", mismatch: "Code does not match", reject: "Reject",
    approved: "Approved. Colleagues will trust this device.", rejected: "Request rejected.",
    faceId: "Face ID", signing: "Signing with a key from the secure chip",
    callOut: (n: string) => `Calling ${n}…`, ringing: "Ringing…", incoming: "Incoming call", ended: "Call ended",
    talk: "Call", zrtp: "Encrypted (ZRTP)", zrtpWait: "Setting up encryption…", sasH: "VERIFICATION CODE",
    sasP: "Compare the code with the other person out loud", sasOk: "Connection secured", sasBad: "The codes did not match — end the call",
    sasNo: "No match", sasYes: "Match", decline: "Decline", accept: "Accept",
    revokedMsg: "Access from this device was revoked by the administrator.", platform: "Secure Corporate Voice Platform",
    url: "URL", companyId: "Company identifier", userCode: "User Code", password: "Password", cont: "Continue",
    portal: "Administrator portal", logout: "Sign out",
    nav: [["overview", "Overview"], ["server", "Server status"], ["users", "Users"], ["devices", "Devices"], ["keys", "Administrator keys"], ["journal", "Audit log"], ["notify", "Notifications"], ["verify", "Encryption check"], ["emergency", "Emergency"]] as [PTab, string][],
    pill: { ACTIVE: "Active", PENDING: "Awaiting approval", REVOKED: "Revoked" } as Record<DevStatus, string>,
    filters: [["", "All"], ["PENDING", "Pending"], ["ACTIVE", "Active"], ["REVOKED", "Revoked"]] as [string, string][],
    devSub: (a: number) => `Active: ${a} of 10 allowed.`,
    colUser: "User", colPlat: "Platform", colStatus: "Status", colAdded: "Added", colSeen: "Last activity", colAct: "Actions",
    revoke: "Revoke", restore: "Restore", del: "Delete", rejectBtn: "Reject",
    awaitAdmin: "Awaiting the administrator’s signature in the app (0 of 1)",
    awaitHint: "Only administrators approve, in their own app: the small button at the bottom right.",
    adminDev: "Administrator device (company key)", approvedLine: "Approved by the administrator until 18.12.2027",
    wipePending: "Waiting for the data wipe", wipeDone: (t: string) => `Data wiped ${t}`, demoPhone: "demo phone",
    revokeH: "Revoke device",
    revokeP: (w: string) => `The device of ${w} will lose access to calls and chat. This user’s other devices keep working.`,
    wipeT: "Also wipe all app data on the phone", wipeT2: "(messages, files, keys).",
    wipeHint: "Android — usually within seconds if the phone is online; iPhone — as soon as the app is opened. A phone that is off or offline gets the command when it comes online.",
    restoreNote: "Access can be restored later (wiped data cannot).",
    totp: "2FA code from the authenticator app", totpDemo: "Any 6 digits work in the demo.",
    cancel: "Cancel", revokeWipeBtn: "Revoke and wipe",
    usersSub: (n: number) => `Total: ${n}`, colName: "Name", colCode: "Code", colTags: "Tags", colDevs: "Devices", colAdmin: "Administrator in the app",
    yes: "yes",
    journalSub: "Each record holds the hash of the previous one: the “Verify” button shows if any record was changed or deleted.",
    integrity: "Log integrity", check: "Verify", chainOk: (n: number) => `The chain is intact: ${n} records, none changed or deleted.`,
    portalActs: "Portal actions",
    actor: { admin: "Administrator", app: "Administrator in the app", system: "System" },
    aCreate: "Company created", aApprove: "Device approved", aReject: "Device request rejected",
    aRevoke: "Device revoked", aRevokeWipe: "Device revoked with data wipe", aWiped: "Phone confirmed the data wipe",
    aRestore: "Device access restored", aEmergency: "EMERGENCY: all devices revoked", aEmergencyWipe: "EMERGENCY: all devices revoked with wipe",
    emSub: "Emergency actions for a compromise: several lost phones, a dismissal, suspected unauthorised access.",
    emWarn: "These actions apply to every company device at once. For a single phone use “Revoke” on the Devices page — you can wipe data there too.",
    emModes: [
      ["revoke", "Revoke all devices", "Removes access to calls and chat from every company device. Data on the phones stays."],
      ["wipe", "Revoke and wipe data on the phones", "The same as revoking, plus a command to every phone to wipe all app data."],
    ] as [string, string, string][],
    emApply: (n: number, c: string) => `Will apply to ${n} devices of “${c}”.`,
    emType: (c: string) => `To confirm, type the company name: ${c}`,
    emDone: (n: number) => `Devices revoked: ${n}. The action is in the audit log.`,
    result: "Result",
    ovLicense: "Licence", ovActive: "Active devices", ovFree: (n: number) => `Free seats: ${n}. The limit is set by the provider.`,
    ovCompany: "Company", ovName: "Name", ovId: "Identifier for signing in to the app", ovUsers: "Users",
    ovDevices: "Devices", ovPending: "Awaiting approval", ovRevoked: "Revoked",
    srvGeneral: "General", srvUptime: "Uptime", srvUptimeV: "23 d 4 h", srvServices: "Services", works: "Running",
    srvGroups: [["Calls", ["SIP proxy", "Media relay", "Database"]], ["Chat", ["Chat server", "Chat room server", "Encryption key server", "File server", "Chat database"]], ["System", ["Web server", "Brute-force protection"]]] as [string, string[]][],
    keysSub: "Employees’ devices are approved by administrators in their own app — with a signature by a key kept in the secure chip of their phone.",
    keysList: "Administrators in the app", keyCode: "Key code",
    notifySub: "Your system’s events in your Telegram in real time, plus an independent watchdog that alerts you if the server goes silent.",
    notifyItems: ["1. Telegram", "2. What to send", "3. Independent watchdog (healthchecks.io)"],
    verifySub: "Capture the server’s real traffic and make sure calls and messages pass through it only in encrypted form.",
    verifyItems: ["1. Quick check", "2. Chat messages on the server", "3. Traffic capture for your own analysis (Wireshark)"],
    demoShort: "This section is shortened in the demo.",
  },
};

const PEOPLE: Record<Lang, Person[]> = {
  uk: [
    { id: "olena", name: "Олена Коваль", code: "1002", tags: ["Партнери"], online: true, verified: true },
    { id: "andrii", name: "Андрій Мельник", code: "1003", tags: ["Судова практика"], online: true, verified: false },
    { id: "iryna", name: "Ірина Шевчук", code: "1004", tags: ["Офіс"], online: false, verified: false },
    { id: "bohdan", name: "Богдан Лисенко", code: "1005", tags: ["Бухгалтерія"], online: false, verified: false },
  ],
  en: [
    { id: "olena", name: "Olena Koval", code: "1002", tags: ["Partners"], online: true, verified: true },
    { id: "andrii", name: "Andrii Melnyk", code: "1003", tags: ["Litigation"], online: true, verified: false },
    { id: "iryna", name: "Iryna Shevchuk", code: "1004", tags: ["Office"], online: false, verified: false },
    { id: "bohdan", name: "Bohdan Lysenko", code: "1005", tags: ["Accounting"], online: false, verified: false },
  ],
};

// day: 0 — сьогодні, 1 — вчора, 3 — кілька днів тому (для роздільників дат).
const CHATS: Record<Lang, Record<string, (Msg & { day: number })[]>> = {
  uk: {
    olena: [
      { id: "o1", out: false, text: "Марто, правки до договору від клієнта прийшли?", time: "09:12", day: 0 },
      { id: "o2", out: true, text: "Так, надіслала файл у розмову. Пункт 4.2 треба обговорити.", time: "09:15", state: "read", day: 0 },
      { id: "o3", out: false, text: "Добре, зідзвонимось о 15:00.", time: "09:16", day: 0 },
    ],
    andrii: [
      { id: "a1", out: false, text: "Засідання перенесли на четвер, 11:30.", time: "17:40", day: 1 },
      { id: "a2", out: true, text: "Дякую, внесла в календар.", time: "17:42", state: "read", day: 1 },
    ],
    iryna: [
      { id: "i1", out: false, text: "Оригінали довіреностей у сейфі, ключ у вас.", time: "12:05", day: 3 },
    ],
    bohdan: [
      { id: "b1", out: false, text: "Рахунок клієнту надішлю зранку.", time: "16:20", day: 3 },
      { id: "b2", out: true, text: "Дякую! Копію — в розмову.", time: "16:22", state: "delivered", day: 3 },
    ],
  },
  en: {
    olena: [
      { id: "o1", out: false, text: "Marta, did the client’s contract edits arrive?", time: "09:12", day: 0 },
      { id: "o2", out: true, text: "Yes, I sent the file in the chat. Clause 4.2 needs a discussion.", time: "09:15", state: "read", day: 0 },
      { id: "o3", out: false, text: "Fine, let’s call at 15:00.", time: "09:16", day: 0 },
    ],
    andrii: [
      { id: "a1", out: false, text: "The hearing moved to Thursday, 11:30.", time: "17:40", day: 1 },
      { id: "a2", out: true, text: "Thanks, it’s in my calendar.", time: "17:42", state: "read", day: 1 },
    ],
    iryna: [
      { id: "i1", out: false, text: "The original powers of attorney are in the safe, you have the key.", time: "12:05", day: 3 },
    ],
    bohdan: [
      { id: "b1", out: false, text: "I’ll send the client’s invoice in the morning.", time: "16:20", day: 3 },
      { id: "b2", out: true, text: "Thanks! A copy to this chat, please.", time: "16:22", state: "delivered", day: 3 },
    ],
  },
};
const OLD_DAY = { uk: "15 груд.", en: "15 Dec" };

const LETTERS = { uk: ["йцукенгшщзхї", "фівапролджє", "ячсмитьбю"], en: ["qwertyuiop", "asdfghjkl", "zxcvbnm"] };

// Значки — спрощені обриси SF Symbols, якими користується застосунок.
const P: Record<string, string> = {
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  chats: '<path fill="currentColor" stroke="none" d="M2 5.5A2.5 2.5 0 0 1 4.5 3h9A2.5 2.5 0 0 1 16 5.5v5a2.5 2.5 0 0 1-2.5 2.5H8l-3.5 3v-3A2.5 2.5 0 0 1 2 10.5z"/><path fill="currentColor" stroke="none" d="M18 8h1.5A2.5 2.5 0 0 1 22 10.5v5a2.5 2.5 0 0 1-2.5 2.5v3L16 18h-4.5A2.5 2.5 0 0 1 9 15.5V15h4.5a4.5 4.5 0 0 0 4.5-4.5z"/>',
  people: '<circle fill="currentColor" stroke="none" cx="9" cy="8" r="3.6"/><path fill="currentColor" stroke="none" d="M2 19.5C2 15.9 5.1 14 9 14s7 1.9 7 5.5V20H2z"/><circle fill="currentColor" stroke="none" cx="17" cy="8.5" r="2.8"/><path fill="currentColor" stroke="none" d="M17.5 13.6c2.7.3 4.5 1.9 4.5 4.6V20h-4.5v-.5c0-2.4-1-4.4-2.7-5.6.8-.2 1.7-.3 2.7-.3z"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  send: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  phone: '<path fill="currentColor" stroke="none" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',
  photo: '<rect x="3" y="5" width="15" height="13" rx="2"/><path d="m3 15 4-4 4 4 2-2 5 5"/><path d="M7 2h12a2 2 0 0 1 2 2v11"/>',
  clip: '<path d="m21.4 11-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6A4 4 0 1 1 18 8.8l-8.6 8.6a2 2 0 1 1-2.8-2.8l8.5-8.5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>',
  mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/><path d="M3 3l18 18"/>',
  speaker: '<path fill="currentColor" stroke="none" d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  hang: '<path fill="currentColor" stroke="none" transform="rotate(135 12 12)" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',
  shield: '<path fill="currentColor" stroke="none" d="M12 2 4 5v6.5C4 16.6 7.4 20.9 12 22c4.6-1.1 8-5.4 8-10.5V5z"/><rect x="9.2" y="10.5" width="5.6" height="4.6" rx="1" fill="#232A27"/><path d="M10.4 10.5V9.4a1.6 1.6 0 0 1 3.2 0v1.1" stroke="#232A27" stroke-width="1.4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" stroke="none"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shieldOk: '<path fill="currentColor" stroke="none" d="M12 2 4 5v6.5C4 16.6 7.4 20.9 12 22c4.6-1.1 8-5.4 8-10.5V5z"/><path d="m8.5 12 2.5 2.5 4.5-5" stroke="#1A211E" stroke-width="2"/>',
  warn: '<path fill="currentColor" stroke="none" d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01" stroke="#1A211E" stroke-width="2"/>',
  face: '<path d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2"/><path d="M9 9v1.5M15 9v1.5M12 9v4.5h-1M9 16c1.6 1.3 4.4 1.3 6 0"/>',
};
const ic = (n: string, s = 20, sw = 2) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/** Короткий «хеш» запису журналу (демо, не криптографія): видно ланцюжок записів. */
function hash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  let h2 = h ^ 0x9e3779b9;
  for (let i = s.length - 1; i >= 0; i--) { h2 ^= s.charCodeAt(i); h2 = Math.imul(h2, 16777619) >>> 0; }
  return h.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
const initials = (n: string) => n.split(" ").map((x) => x[0]).join("").slice(0, 2).toUpperCase();
const pad = (n: number) => String(n).padStart(2, "0");
const clock = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const stamp = () => { const d = new Date(); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}, ${clock()}`; };

export function initDemo(): void {
  const root = document.querySelector<HTMLElement>("[data-demo]");
  if (!root) return;
  const lang = (root.dataset.lang as Lang) || "uk";
  const t = L[lang];
  const screen = root.querySelector<HTMLElement>("[data-screen]")!;
  const portal = root.querySelector<HTMLElement>("[data-portal]")!;
  const people = PEOPLE[lang];
  const person = (id: string) => people.find((p) => p.id === id)!;

  const fresh = () => ({
    screen: "main" as Screen,
    tab: "chats" as "chats" | "contacts",
    infoOpen: false,
    search: "",
    open: null as string | null,
    zsChat: false,
    zsKeys: false,
    revealed: null as string | null,
    inputRevealed: false,
    draft: "",
    kb: false,
    contrast: 1,
    shuffled: shuffleRows(),
    call: null as Call | null,
    phone: "ok" as "ok" | "revoked" | "wiped",
    faceId: false,
    reqResult: "",
    chats: JSON.parse(JSON.stringify(CHATS[lang])) as Record<string, (Msg & { day: number })[]>,
    unread: { olena: 1 } as Record<string, number>,
    missed: { iryna: true } as Record<string, boolean>,
    // портал
    ptab: "devices" as PTab,
    filter: "",
    modal: null as null | { kind: "revoke"; id: string; wipe: boolean; totp: string } | { kind: "emergency"; mode: string; typed: string; totp: string },
    emResult: "",
    verified: "",
    devices: [
      { id: "d1", who: t.me, platform: "iOS", model: "iPhone 15", status: "ACTIVE", added: "02.12.2026, 10:14", seen: "", self: true, admin: true },
      { id: "d2", who: people[0].name, platform: "iOS", model: "iPhone 14 Pro", status: "ACTIVE", added: "02.12.2026, 10:31", seen: "" },
      { id: "d3", who: people[1].name, platform: "Android", model: "Samsung Galaxy S23", status: "ACTIVE", added: "02.12.2026, 11:02", seen: "" },
      { id: "d4", who: people[2].name, platform: "Android", model: "Google Pixel 8", status: "ACTIVE", added: "03.12.2026, 09:47", seen: "17.12.2026, 18:20" },
      { id: "d5", who: people[3].name, platform: "Android", model: "Samsung Galaxy A55", status: "PENDING", added: "", seen: "" },
    ] as Device[],
    log: [] as LogRow[],
  });

  let S = fresh();
  let timers: number[] = [];
  const later = (ms: number, fn: () => void) => { timers.push(window.setTimeout(fn, ms)); };
  let tick = 0;

  function shuffleRows(): Record<string, string[]> {
    const out: Record<string, string[]> = {};
    const rows: Record<string, string> = { d: "1234567890", ...Object.fromEntries(LETTERS[lang].map((r, i) => [`l${i}`, r])) };
    for (const [id, row] of Object.entries(rows)) {
      const k = [...row];
      for (let n = 0; n < Math.max(1, Math.floor(k.length / 5)); n++) {
        const j = Math.floor(Math.random() * (k.length - 1));
        [k[j], k[j + 1]] = [k[j + 1], k[j]];
      }
      out[id] = k;
    }
    return out;
  }

  function addLog(actor: string, text: string, details = "", alarm = false) {
    const prev = S.log.length ? S.log[S.log.length - 1].hash : "0".repeat(16);
    S.log.push({ t: stamp(), actor, text, details, hash: hash(prev + text + details), alarm });
  }
  const initLog = () => {
    addLog(t.actor.system, t.aCreate, t.firm);
    S.devices.forEach((d) => { d.seen = d.seen || stamp(); d.added = d.added || stamp(); });
  };
  initLog();

  const selfDevice = () => S.devices.find((d) => d.self)!;
  const pendingCount = () => S.devices.filter((d) => d.status === "PENDING").length;

  // ================= ТЕЛЕФОН =================

  const statusBar = () => `<div class="a-sb"><b>9:41</b><span class="a-sb__r"><i class="sig"><s></s><s></s><s></s><s></s></i><i class="bat"><s></s></i></span></div>`;

  function phoneHTML(): string {
    if (S.phone !== "ok") return statusBar() + setupHTML();
    let body = "";
    if (S.call) body = callHTML();
    else if (S.screen === "chat" && S.open) body = chatHTML(S.open);
    else if (S.screen === "settings") body = settingsHTML();
    else if (S.screen === "admin") body = adminHTML();
    else if (S.screen === "adminReq") body = adminReqHTML();
    else body = mainHTML();
    const face = S.faceId ? `<div class="a-face"><div>${ic("face", 64, 1.6)}<b>${t.faceId}</b><small>${t.signing}</small></div></div>` : "";
    return statusBar() + body + face;
  }

  // ---------- головна: «Чати | Контакти» ----------
  function mainHTML(): string {
    const top = `<div class="a-top"><img src="/demo/app-logo.png" alt="" width="44" height="44"/><div class="a-top__t"><b>SCVP</b><small>${t.secure}</small></div><span class="sp"></span><button class="a-icon" data-act="noop" aria-label="bell">${ic("bell", 22, 1.6)}</button><button class="a-icon" data-act="settings" aria-label="${t.settings}">${ic("gear", 22, 1.6)}</button></div>`;
    const rows = (k: string, v: string, last = false) => `<div class="a-info__r${last ? " last" : ""}"><span>${k}</span><b>${v}</b></div>`;
    const badge = (k: string, v: string) => `<div class="a-info__r"><span>${k}</span><span class="a-badge ok">${v}</span></div>`;
    const info = `<div class="a-info"><button class="a-info__r a-info__name${S.infoOpen ? "" : " last"}" data-act="info"><span>${t.name}</span><b>${esc(t.me)} <em class="${S.infoOpen ? "up" : ""}">${ic("chevD", 12, 3)}</em></b></button>${S.infoOpen ? rows(t.number, t.meCode) + badge(t.license, "OK") + rows(t.valid, t.validDate) + badge(t.connection, t.secureBadge) + rows(t.company, esc(t.firm), true) : ""}</div>`;
    const search = `<div class="a-search">${ic("search", 17)}<input data-search placeholder="${t.search}" value="${esc(S.search)}" autocomplete="off" spellcheck="false"/></div>`;
    const q = S.search.trim().toLowerCase();
    const list = people.filter((p) => !q || p.name.toLowerCase().includes(q) || p.code.includes(q));
    const cards = list.map((p) => (S.tab === "chats" ? chatCard(p) : contactCard(p))).join("") || `<p class="a-empty">${lang === "uk" ? "Нічого не знайдено" : "Nothing found"}</p>`;
    const total = Object.values(S.unread).reduce((a, b) => a + b, 0) + (S.missed.iryna ? 0 : 0);
    const tb = (id: string, icon: string, label: string, n: number) => `<button class="a-dock__b${S.tab === id ? " on" : ""}" data-act="tab" data-v="${id}">${ic(icon, 15)}${label}${n ? `<i>${n}</i>` : ""}</button>`;
    const pend = pendingCount();
    const island = `<button class="a-dock__adm" data-act="admin" aria-label="${t.adminMode}">${ic("shield", 19)}${pend ? `<i>${pend}</i>` : ""}</button>`;
    return `<div class="a-main">${top}<div class="a-pad">${info}${search}</div><div class="a-list">${cards}</div><div class="a-dock">${tb("chats", "chats", t.chats, total)}${tb("contacts", "people", t.contacts, 0)}<span class="sp"></span>${island}</div></div>`;
  }

  function lastOf(p: Person) { const m = S.chats[p.id]; return m[m.length - 1]; }
  function timeLabel(m: { time: string; day: number }) { return m.day === 0 ? m.time : m.day === 1 ? t.yesterday : OLD_DAY[lang]; }

  function avatar(p: Person, size = 42, unread = 0) {
    const dot = p.online ? `<i class="a-dot on"></i>` : "";
    const un = unread ? `<b class="a-av__n">${unread}</b>` : "";
    return `<span class="a-av" style="width:${size}px;height:${size}px">${initials(p.name)}${dot}${un}</span>`;
  }

  function ticks(st?: MsgState) {
    if (!st) return "";
    if (st === "sending") return `<span class="a-tk">${ic("clock", 11, 2.4)}</span>`;
    if (st === "read") return `<span class="a-tk read">${ic("check", 11, 3)}${ic("check", 11, 3)}</span>`;
    return `<span class="a-tk">${ic("check", 11, 3)}</span>`;
  }

  function chatCard(p: Person) {
    const m = lastOf(p);
    const un = S.unread[p.id] || 0;
    const missed = S.missed[p.id];
    const text = missed ? `${ic("phone", 12)} ${t.missed}` : esc(m.text);
    const cls = missed ? "missed" : un ? "unread" : "";
    const ev = S.zsChat && !missed ? `<span class="a-veil" aria-label="${t.hidden}"><s style="width:80%"></s></span>` : `<span class="a-ev ${cls}">${m.out ? ticks(m.state) : ""}${text}</span>`;
    return `<div class="a-card" data-act="open" data-v="${p.id}" role="button" tabindex="0">${avatar(p, 42, un)}<div class="a-card__m"><b>${esc(p.name)}</b>${ev}<small>${esc(p.tags.join(" · "))}</small></div><div class="a-card__r"><button class="a-call" data-act="call" data-v="${p.id}">${t.call}</button><span class="${un ? "hot" : ""}">${timeLabel(m)}</span></div></div>`;
  }

  function contactCard(p: Person) {
    return `<div class="a-card" data-act="open" data-v="${p.id}" role="button" tabindex="0">${avatar(p)}<div class="a-card__m"><b>${esc(p.name)}</b><span class="a-ev">${p.code}</span><small>${esc(p.tags.join(" · "))}</small></div><div class="a-card__r"><button class="a-call" data-act="call" data-v="${p.id}">${t.call}</button><span></span></div></div>`;
  }

  // ---------- розмова ----------
  function bars(text: string, out: boolean): string {
    const lines = Math.max(1, Math.ceil(text.length / 26));
    let h = "";
    for (let i = 0; i < lines; i++) {
      const w = i === lines - 1 ? Math.max(30, Math.min(100, ((text.length % 26 || 26) / 26) * 100)) : 100;
      h += `<s style="width:${w}%"></s>`;
    }
    return `<span class="a-veil ${out ? "out" : ""}" style="min-width:${Math.min(text.length, 26) * 8}px">${h}</span>`;
  }

  function chatHTML(id: string): string {
    const p = person(id);
    let lastDay = -1;
    const feed = S.chats[id].map((m) => {
      let sep = "";
      if (m.day !== lastDay) { lastDay = m.day; sep = `<div class="a-date">${m.day === 0 ? t.today : m.day === 1 ? t.yesterdayCap : OLD_DAY[lang]}</div>`; }
      const hidden = S.zsChat && S.revealed !== m.id;
      const body = hidden ? bars(m.text, m.out) : esc(m.text);
      const st = m.out && m.state ? `<em class="${m.state === "sending" ? "" : "ok"}">${t.st[m.state]}</em>` : "";
      return `${sep}<div class="a-msg ${m.out ? "out" : "in"}"><div class="a-bb" ${S.zsChat ? `data-act="reveal" data-v="${m.id}" role="button" tabindex="0"` : ""} ${hidden ? `aria-label="${t.hidden}"` : ""}>${body}</div><div class="a-meta">${m.time}${st}</div></div>`;
    }).join("");
    const presence = p.online ? `<small class="on">${t.online}</small>` : `<small>${p.code}</small>`;
    const sec = p.verified ? `<span class="a-sec ok">${t.verified} ${ic("chevR", 10, 3)}</span>` : `<span class="a-sec">${t.notVerified} ${ic("chevR", 10, 3)}</span>`;
    const head = `<div class="a-chathead"><button class="a-isl a-isl--sq" data-act="back" aria-label="←">${ic("back", 18, 2.4)}</button><div class="a-isl a-isl--name"><b>${esc(p.name)}</b>${presence}</div>${sec}<div class="a-isl a-isl--btns"><button data-act="noop" aria-label="search">${ic("search", 17, 2.4)}</button><i></i><button data-act="call" data-v="${p.id}" aria-label="call">${ic("phone", 17)}</button></div></div>`;
    const hideInput = S.zsChat && !S.inputRevealed;
    const eye = S.zsChat ? `<button class="a-eye" data-act="eye" aria-label="eye">${ic(S.inputRevealed ? "eyeOff" : "eye", 20, 1.8)}</button>` : "";
    const canSend = S.draft.trim().length > 0;
    const bar = `<div class="a-compose"><span class="a-cicon g">${ic("photo", 22, 1.7)}</span><span class="a-cicon">${ic("clip", 22, 1.7)}</span><div class="a-field"><input data-input class="${hideInput ? "hide" : ""}" placeholder="${t.write}" value="${esc(S.draft)}" ${S.zsKeys ? 'inputmode="none"' : ""} autocomplete="off" spellcheck="false"/>${hideInput && S.draft ? '<span class="a-ov"></span>' : ""}</div>${eye}<button class="a-send${canSend ? " on" : ""}" data-act="send" aria-label="send">${ic("send", 20, 2.6)}</button></div>`;
    const kb = S.zsKeys && S.kb ? keyboardHTML() : "";
    return `<div class="a-chat">${head}<div class="a-feed" data-feed>${feed}</div>${bar}${kb}</div>`;
  }

  function keyboardHTML(): string {
    const c = ["#EAF2EE", "#6f7c76", "#3a4440"][S.contrast];
    const key = (k: string) => `<button data-act="key" data-v="${esc(k)}" style="color:${c}">${esc(k)}</button>`;
    const row = (id: string, shift = 0) => `<div class="r" style="padding-left:${shift}px">${S.shuffled[id].map(key).join("")}</div>`;
    const bar = `<div class="r bar"><button data-act="kbshuffle" aria-label="⤨" style="font-size:26px">⤨</button><button data-act="kbcontrast" aria-label="◐" style="font-size:23px">◐</button><span class="sp"></span><button data-act="kbhide" aria-label="⌄">${ic("chevD", 20, 2.2)}</button></div>`;
    const bottom = `<div class="r"><button class="svc" data-act="key" data-v=",">,</button><button class="svc" style="flex:4" data-act="key" data-v=" ">${lang === "uk" ? "пробіл" : "space"}</button><button class="svc" data-act="key" data-v=".">.</button><button class="svc" data-act="kbdel">⌫</button></div>`;
    return `<div class="a-kb">${bar}${row("d")}${row("l0", 3)}${row("l1", 9)}${row("l2", 5)}${bottom}</div>`;
  }

  // ---------- дзвінок ----------
  function callHTML(): string {
    const c = S.call!;
    const p = person(c.who);
    const status = c.phase === "dialing" ? t.callOut(p.name) : c.phase === "ringing" ? t.ringing : c.phase === "incoming" ? t.incoming : c.phase === "ended" ? t.ended : p.name;
    let mid = "";
    if (c.phase === "incoming") mid = `<p class="a-call__sub">${esc(p.name)}</p>`;
    if (c.phase === "zrtp" || c.phase === "active") {
      const s = Math.floor((Date.now() - c.start) / 1000);
      const bad = c.sas === "bad";
      const cap = c.phase === "zrtp" ? `<span class="a-zrtp wait">${ic("lock", 11)}${t.zrtpWait}</span>` : bad ? `<span class="a-zrtp bad">${ic("warn", 11)}${lang === "uk" ? "Не перевірено: коди не збіглися" : "Not verified: the codes did not match"}</span>` : `<span class="a-zrtp">${ic("lock", 11)}${t.zrtp}</span>`;
      mid = `<p class="a-call__sub">${t.talk}</p><p class="a-call__tm" data-timer>${pad(Math.floor(s / 60))}:${pad(s % 60)}</p>${cap}`;
    }
    let sas = "";
    if (c.phase === "zrtp") sas = `<div class="a-sas wait"><i class="a-spin"></i>${t.zrtpWait}</div>`;
    if (c.phase === "active") {
      const code = "7FK2".split("").join("  ");
      const foot = c.sas === "ok" ? `<p class="a-sas__ok">${ic("shieldOk", 18)}${t.sasOk}</p>`
        : c.sas === "bad" ? `<p class="a-sas__bad">${ic("warn", 16)}${t.sasBad}</p>`
        : `<p class="a-sas__p">${t.sasP}</p><div class="a-sas__btns"><button class="no" data-act="sasno">${ic("x", 15, 2.6)}${t.sasNo}</button><button class="yes" data-act="sasyes">${ic("check", 15, 2.6)}${t.sasYes}</button></div>`;
      sas = `<div class="a-sas${c.sas === "bad" ? " bad" : ""}"><p class="a-sas__h">${t.sasH}</p><p class="a-sas__code">${code}</p>${foot}</div>`;
    }
    const micLocked = c.phase === "active" ? c.sas !== "ok" : true;
    const controls = c.phase === "incoming"
      ? `<div class="a-call__in"><div><button class="a-round red big" data-act="hangup" aria-label="${t.decline}">${ic("hang", 28)}</button><small>${t.decline}</small></div><div><button class="a-round green big" data-act="accept" aria-label="${t.accept}">${ic("phone", 28)}</button><small>${t.accept}</small></div></div>`
      : `<div class="a-call__ctl"><button class="a-round${micLocked ? " lock" : ""}" data-act="noop" aria-label="mic">${ic("mic", 23, 1.9)}</button><button class="a-round red big" data-act="hangup" aria-label="hangup">${ic("hang", 28)}</button><button class="a-round${c.speaker ? " spk" : ""}" data-act="speaker" aria-label="speaker">${ic("speaker", 23, 1.9)}</button></div>`;
    return `<div class="a-callv"><div class="a-call__av">${initials(p.name)}</div><p class="a-call__st">${esc(status)}</p>${mid}${sas}<span class="sp"></span>${controls}</div>`;
  }

  // ---------- налаштування ----------
  function settingsHTML(): string {
    const tg = (act: string, on: boolean, label: string) => `<label class="a-tg"><span>${label}</span><input type="checkbox" data-act="${act}" ${on ? "checked" : ""}/></label>`;
    return `<div class="a-sub"><div class="a-subhead"><button data-act="home" aria-label="←">${ic("back", 20, 2)}</button><b>${t.settings}</b></div><div class="a-set">
      <p class="a-sec-t">${t.account}</p><div class="a-scard"><b class="big">${esc(t.me)}</b><span>${t.meCode}</span><span>${esc(t.firm)}</span></div>
      <p class="a-sec-t">${t.zsH}</p><div class="a-scard">${tg("zschat", S.zsChat, "Zero Sight Chat")}<p>${t.zsChatP}</p><hr/>${tg("zskeys", S.zsKeys, "Zero Sight Keys")}<p>${t.zsKeysP}</p></div>
      <p class="a-sec-t">${t.encH}</p><div class="a-scard"><span class="a-badge ok" style="justify-self:start">${t.basic}</span><p>${t.encP}</p></div>
      <p class="a-sec-t">${t.lockH}</p><div class="a-scard"><label class="a-tg"><span>${t.lockT}</span><input type="checkbox" checked disabled/></label><p>${t.lockP}</p><hr/><div class="a-kv"><span>${t.duress}</span><span class="m">${t.off}</span></div><p>${t.duressP}</p></div>
    </div></div>`;
  }

  // ---------- режим адміністратора ----------
  function adminHTML(): string {
    const req = S.devices.filter((d) => d.status === "PENDING");
    const reqs = req.length
      ? req.map((d) => `<button class="a-scard a-row" data-act="adminreq" data-v="${d.id}"><span><b>${esc(d.who)} · ${people.find((p) => p.name === d.who)?.code ?? ""}</b><small>${t.kindNew} · ${t.zeroOf}</small></span>${ic("chevR", 16)}</button>`).join("")
      : `<p class="a-muted">${t.noRequests}</p>`;
    const devs = S.devices.filter((d) => d.status !== "PENDING").map((d) => {
      const code = d.self ? t.meCode : people.find((p) => p.name === d.who)?.code ?? "";
      const st = d.status === "REVOKED" ? `<small class="r">${t.stRevoked}</small>` : `<small>${t.approvedUntil}</small>`;
      return `<div class="a-scard a-row"><span><b>${esc(d.who)} · ${code}</b><small>${d.platform} ${esc(d.model)}</small>${st}</span></div>`;
    }).join("");
    return `<div class="a-sub"><div class="a-subhead plain"><button data-act="home" aria-label="←">${ic("chevL", 20, 2.4)}</button><b>${t.adminMode}</b></div><div class="a-set">
      <p class="a-sec-t">${t.requests(req.length)}</p>${reqs}
      <p class="a-sec-t">${t.devicesH}</p>${devs}</div></div>`;
  }

  function adminReqHTML(): string {
    const d = S.devices.find((x) => x.id === "d5")!;
    const p = person("bohdan");
    const done = d.status !== "PENDING";
    const btns = done ? "" : `<button class="a-btn" data-act="approve">${t.approve}</button><button class="a-btn-t red" data-act="rejectreq">${t.mismatch}</button><button class="a-btn-t" data-act="rejectreq">${t.reject}</button>`;
    return `<div class="a-sub"><div class="a-subhead plain"><button data-act="admin" aria-label="←">${ic("chevL", 20, 2.4)}</button><b>${t.request}</b></div><div class="a-set a-req">
      <b class="a-req__n">${esc(p.name)} · ${p.code}</b><span class="a-muted">${d.platform} ${esc(d.model)}</span>
      <p class="a-req__code">K7Q-4F2</p>
      <p>${t.askCode(p.name)}</p>
      ${S.reqResult ? `<p class="a-req__res">${S.reqResult}</p>` : ""}${btns}</div></div>`;
  }

  // ---------- вхід (після відкликання / стирання) ----------
  function setupHTML(): string {
    const f = (l: string, ph: string) => `<label class="a-f"><span>${l}</span><input disabled placeholder="${ph}"/></label>`;
    const err = S.phone === "revoked" ? `<p class="a-err">${t.revokedMsg}</p>` : "";
    return `<div class="a-setup"><img src="/demo/app-logo.png" alt="" width="88" height="88"/><b>SCVP</b><small>${t.platform}</small>
      <div class="a-setup__f">${f(t.url, "https://server.example.com/")}${f(t.companyId, "company")}${f(t.userCode, "1001")}${f(t.password, "••••••••")}</div>${err}
      <button class="a-btn" disabled>${t.cont}</button></div>`;
  }

  // ================= ПОРТАЛ =================

  function pill(s: DevStatus) { return `<span class="p-pill ${s}"><i></i>${t.pill[s]}</span>`; }
  const btn = (label: string, act: string, v = "", kind = "", dis = false) => `<button class="p-btn ${kind}" data-act="${act}" data-v="${v}" ${dis ? "disabled" : ""}>${label}</button>`;
  const card = (title: string, body: string, extra = "") => `<section class="p-card ${extra}">${title ? `<h4>${title}</h4>` : ""}${body}</section>`;
  const field = (k: string, v: string) => `<div class="p-field"><span>${k}</span><b>${v}</b></div>`;
  const head = (h: string, sub = "") => `<h3>${h}</h3>${sub ? `<p class="p-sub">${sub}</p>` : ""}`;

  function portalHTML(): string {
    const nav = t.nav.map(([id, l]) => `<button class="${S.ptab === id ? "on" : ""}${id === "emergency" ? " danger" : ""}" data-act="ptab" data-v="${id}">${l}</button>`).join("");
    const header = `<div class="p-head"><b>SCVP</b><small>${t.portal}</small><span class="p-co">· ${esc(t.firm)}</span><span class="sp"></span><small class="p-me">${t.admin} · ${t.adminMail}</small><span class="p-out">${t.logout}</span></div>`;
    return `${header}<div class="p-body"><nav class="p-nav">${nav}</nav><div class="p-main">${pageHTML()}</div></div>${modalHTML()}`;
  }

  function pageHTML(): string {
    const active = S.devices.filter((d) => d.status === "ACTIVE").length;
    switch (S.ptab) {
      case "overview": return head(lang === "uk" ? "Огляд" : "Overview", esc(t.firm)) + `<div class="p-grid2">${card(t.ovLicense, `<div class="p-big"><span>${t.ovActive}</span><b>${active} / 10</b></div><div class="p-prog"><i style="width:${active * 10}%"></i></div><p class="p-hint">${t.ovFree(10 - active)}</p>`)}${card(t.ovCompany, field(t.ovName, esc(t.firm)) + field(t.ovId, `<code>${t.firmId}</code>`) + field(t.ovUsers, "5"))}${card(t.ovDevices, field(t.ovActive, String(active)) + field(t.ovPending, String(pendingCount())) + field(t.ovRevoked, String(S.devices.filter((d) => d.status === "REVOKED").length)))}</div>`;
      case "server": return head(t.nav[1][1]) + `<div class="p-grid2">${card(t.srvGeneral, field(t.srvUptime, t.srvUptimeV) + field("CPU", "4 vCPU · 7%"))}</div>` + card(t.srvServices, `<div class="p-svc">${t.srvGroups.map(([g, list]) => `<div><p class="p-cap">${g}</p>${list.map((s) => `<div class="p-svc__r"><span>${s}</span><span class="p-pill ACTIVE"><i></i>${t.works}</span></div>`).join("")}</div>`).join("")}</div>`);
      case "users": {
        const rows = [{ n: t.me, c: t.meCode, tags: lang === "uk" ? "Партнери" : "Partners", adm: true }, ...people.map((p) => ({ n: p.name, c: p.code, tags: p.tags.join(", "), adm: false }))]
          .map((u) => `<tr><td><b>${esc(u.n)}</b></td><td class="mono">${u.c}</td><td>${esc(u.tags)}</td><td>${S.devices.filter((d) => d.who === u.n && d.status !== "REVOKED").length}</td><td>${u.adm ? t.yes : "—"}</td></tr>`).join("");
        return head(t.nav[2][1], t.usersSub(5)) + card("", `<div class="p-scroll"><table><thead><tr><th>${t.colName}</th><th>${t.colCode}</th><th>${t.colTags}</th><th>${t.colDevs}</th><th>${t.colAdmin}</th></tr></thead><tbody>${rows}</tbody></table></div>`);
      }
      case "devices": return devicesHTML(active);
      case "keys": return head(t.nav[4][1], t.keysSub) + card(t.keysList, `<div class="p-svc__r"><span><b>${esc(t.me)}</b> · ${t.meCode}<br/><small class="p-hint">iPhone 15</small></span><span class="mono">${t.keyCode}: R4M-8WD</span></div>`) + `<p class="p-hint">${t.demoShort}</p>`;
      case "journal": {
        const items = [...S.log].reverse().map((r) => `<div class="p-log${r.alarm ? " alarm" : ""}"><div class="p-log__t"><span class="mono">${r.t}</span><span class="p-tag">${r.actor}</span></div><p>${esc(r.text)}</p>${r.details ? `<small>${esc(r.details)}</small>` : ""}<code class="mono">#${S.log.indexOf(r) + 1} · ${r.hash.slice(0, 12)}…</code></div>`).join("");
        return head(t.nav[5][1], t.journalSub) + card(t.integrity, `<div class="p-row">${S.verified ? `<p class="p-ok">${S.verified}</p>` : "<span></span>"}${btn(t.check, "verify")}</div>`) + card(t.portalActs, `<div class="p-logs">${items}</div>`);
      }
      case "notify": return head(t.nav[6][1], t.notifySub) + t.notifyItems.map((x) => card(x, `<p class="p-hint">${t.demoShort}</p>`)).join("");
      case "verify": return head(t.nav[7][1], t.verifySub) + t.verifyItems.map((x) => card(x, `<p class="p-hint">${t.demoShort}</p>`)).join("");
      case "emergency": return head(t.nav[8][1], t.emSub) + `<div class="p-alert">${t.emWarn}</div><div class="p-grid2">${t.emModes.map(([m, title, sum]) => card(title, `<p class="p-hint">${sum}</p><div>${btn(title + "…", "emergency", m, "danger")}</div>`)).join("")}</div>` + (S.emResult ? card(t.result, `<p class="p-ok">${S.emResult}</p>`) : "");
    }
  }

  function devicesHTML(active: number): string {
    const count = (k: string) => S.devices.filter((d) => d.status === k).length;
    const tabs = t.filters.map(([k, l]) => `<button class="p-f${S.filter === k ? " on" : ""}" data-act="filter" data-v="${k}">${l}${k ? ` (${count(k)})` : ""}</button>`).join("");
    const list = S.devices.filter((d) => !S.filter || d.status === S.filter);
    const rows = list.map((d) => {
      const code = d.self ? t.meCode : people.find((p) => p.name === d.who)?.code ?? "";
      let lines = "";
      if (d.status === "PENDING") lines = `<div class="p-l">${t.awaitAdmin}</div><div class="p-l s">${t.awaitHint}</div>`;
      else if (d.status === "ACTIVE") lines = `<div class="p-l">${d.admin ? t.adminDev : t.approvedLine}</div>`;
      if (d.wipe === "pending") lines += `<div class="p-l w">${t.wipePending}</div>`;
      if (d.wipe === "done") lines += `<div class="p-l ok">${t.wipeDone(d.seen)}</div>`;
      const acts = (d.status === "ACTIVE" ? btn(t.revoke, "revoke", d.id, "danger") : "") + (d.status === "REVOKED" ? btn(t.restore, "restore", d.id) : "") + btn(d.status === "PENDING" ? t.rejectBtn : t.del, d.status === "PENDING" ? "rejectreq" : "noop", d.id, "ghost");
      return `<tr><td><b>${esc(d.who)}</b>${d.self ? ` <span class="p-demo">${t.demoPhone}</span>` : ""}<div class="mono p-l">${code}<span class="c-plat-in"> · ${d.platform}</span></div></td><td class="c-plat">${d.platform}</td><td>${pill(d.status)}${lines}</td><td class="mono s c-add">${d.added || "—"}</td><td class="mono s">${d.status === "PENDING" ? "—" : d.seen}</td><td><div class="p-acts">${acts}</div></td></tr>`;
    }).join("");
    return head(t.nav[3][1], t.devSub(active)) + card("", `<div class="p-fs">${tabs}</div><div class="p-scroll"><table><thead><tr><th>${t.colUser}</th><th class="c-plat">${t.colPlat}</th><th>${t.colStatus}</th><th class="c-add">${t.colAdded}</th><th>${t.colSeen}</th><th class="r">${t.colAct}</th></tr></thead><tbody>${rows}</tbody></table></div>`);
  }

  function modalHTML(): string {
    const m = S.modal;
    if (!m) return "";
    const totpOk = /^\s*\d{3}\s*\d{3}\s*$/.test(m.totp);
    const totp = `<label class="p-lbl"><span>${t.totp}</span><input class="mono" data-modal="totp" inputmode="numeric" placeholder="000000" maxlength="7" value="${esc(m.totp)}"/><small>${t.totpDemo}</small></label>`;
    if (m.kind === "revoke") {
      const d = S.devices.find((x) => x.id === m.id)!;
      return `<div class="p-modal"><div class="p-modal__in" role="dialog" aria-label="${t.revokeH}"><h4>${t.revokeH}</h4><p>${t.revokeP(esc(d.who))}</p>
        <label class="p-chk"><input type="checkbox" data-modal="wipe" ${m.wipe ? "checked" : ""}/><span><b>${t.wipeT}</b> ${t.wipeT2}<small>${t.wipeHint}</small></span></label>
        <p>${t.restoreNote}</p>${m.wipe ? totp : ""}
        <div class="p-modal__b">${btn(t.cancel, "mclose")}${btn(m.wipe ? t.revokeWipeBtn : t.revoke, "mrevoke", "", "danger", m.wipe && !totpOk)}</div></div></div>`;
    }
    const mode = t.emModes.find(([k]) => k === m.mode)!;
    const n = S.devices.filter((d) => d.status !== "REVOKED").length;
    const ok = m.typed.trim() === t.firm && totpOk;
    return `<div class="p-modal"><div class="p-modal__in" role="dialog" aria-label="${mode[1]}"><h4>${mode[1]}</h4><div class="p-alert">${t.emApply(n, esc(t.firm))}</div>
      <label class="p-lbl"><span>${t.emType(esc(t.firm))}</span><input data-modal="typed" value="${esc(m.typed)}"/></label>${totp}
      <div class="p-modal__b">${btn(t.cancel, "mclose")}${btn(mode[1], "memergency", "", "danger", !ok)}</div></div></div>`;
  }

  // ================= МАЛЮВАННЯ Й ПОДІЇ =================

  function render(focus: "" | "input" | "search" | string = "") {
    screen.innerHTML = phoneHTML();
    portal.innerHTML = portalHTML();
    const feed = screen.querySelector<HTMLElement>("[data-feed]");
    if (feed) feed.scrollTop = feed.scrollHeight;
    if (focus) {
      const el = focus === "input" ? screen.querySelector<HTMLInputElement>("[data-input]")
        : focus === "search" ? screen.querySelector<HTMLInputElement>("[data-search]")
        : portal.querySelector<HTMLInputElement>(`[data-modal="${focus}"]`);
      if (el) { el.focus({ preventScroll: true }); el.setSelectionRange?.(el.value.length, el.value.length); }
    }
  }

  function send() {
    const text = S.draft.trim();
    if (!text || !S.open) return;
    const chat = S.chats[S.open];
    const m = { id: `m${Date.now()}`, out: true, text, time: clock(), state: "sending" as MsgState, day: 0 };
    chat.push(m);
    S.draft = "";
    S.inputRevealed = false;
    render("input");
    const keep = () => (document.activeElement?.hasAttribute("data-input") ? "input" : "");
    later(500, () => { m.state = "sent"; if (S.open) render(keep()); });
    later(1100, () => { m.state = "delivered"; if (S.open) render(keep()); });
    later(2300, () => { m.state = "read"; if (S.open) render(keep()); });
  }

  function startCall(who: string, dir: "out" | "in") {
    S.call = { who, dir, phase: dir === "in" ? "incoming" : "dialing", start: Date.now(), sas: "wait", speaker: false };
    S.kb = false;
    if (dir === "out") {
      later(900, () => { if (S.call?.phase === "dialing") { S.call.phase = "ringing"; render(); } });
      later(2400, () => { if (S.call?.phase === "ringing") connect(); });
    }
  }

  function connect() {
    if (!S.call) return;
    S.call.phase = "zrtp"; S.call.start = Date.now();
    render();
    later(1100, () => { if (S.call?.phase === "zrtp") { S.call.phase = "active"; render(); } });
    clearInterval(tick);
    tick = window.setInterval(() => {
      const el = screen.querySelector("[data-timer]");
      if (!S.call || !el) return;
      const s = Math.floor((Date.now() - S.call.start) / 1000);
      el.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
    }, 1000);
  }

  function hangup() {
    if (!S.call) return;
    clearInterval(tick);
    S.call.phase = "ended";
    render();
    later(900, () => { S.call = null; render(); });
  }

  function revokeDevice(id: string, wipe: boolean) {
    const d = S.devices.find((x) => x.id === id)!;
    d.status = "REVOKED";
    addLog(t.actor.admin, wipe ? t.aRevokeWipe : t.aRevoke, `${d.who} · ${d.model}`);
    if (wipe) d.wipe = "pending";
    if (d.self) { S.phone = "revoked"; S.call = null; clearInterval(tick); }
    if (wipe) {
      later(1600, () => {
        d.wipe = "done"; d.seen = stamp();
        addLog(t.actor.system, t.aWiped, `${d.who} · ${d.model}`);
        if (d.self) S.phone = "wiped";
        render();
      });
    }
  }

  function approveRequest() {
    S.faceId = true;
    render();
    later(1100, () => {
      S.faceId = false;
      const d = S.devices.find((x) => x.id === "d5")!;
      d.status = "ACTIVE"; d.added = stamp(); d.seen = stamp();
      addLog(t.actor.app, t.aApprove, `${d.who} · ${d.model} · K7Q-4F2`);
      S.reqResult = t.approved;
      render();
    });
  }

  function rejectRequest() {
    const i = S.devices.findIndex((x) => x.id === "d5");
    if (i < 0 || S.devices[i].status !== "PENDING") return;
    addLog(t.actor.app, t.aReject, `${S.devices[i].who} · ${S.devices[i].model}`);
    S.devices.splice(i, 1);
    S.reqResult = t.rejected;
  }

  function reset() {
    timers.forEach(clearTimeout); timers = []; clearInterval(tick);
    S = fresh(); initLog();
  }

  root.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    if (target.matches("[data-input]")) {
      if (S.zsKeys && !S.kb) { S.kb = true; render("input"); }
      return;
    }
    if (target.closest(".p-modal") && !target.closest(".p-modal__in")) { S.modal = null; render(); return; }
    const el = target.closest<HTMLElement>("[data-act], [data-tab], [data-reset], [data-sim]");
    if (!el) return;
    if (el.hasAttribute("data-reset")) { reset(); render(); return; }
    if (el.hasAttribute("data-sim")) {
      if (S.phone === "ok" && !S.call) { S.screen = S.screen === "adminReq" ? "main" : S.screen; startCall("andrii", "in"); render(); }
      return;
    }
    if (el.dataset.tab) {
      root.querySelectorAll<HTMLElement>("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b === el)));
      root.querySelectorAll<HTMLElement>("[data-pane]").forEach((p) => p.classList.toggle("is-on", p.dataset.pane === el.dataset.tab));
      return;
    }
    const act = el.dataset.act!;
    const v = el.dataset.v ?? "";
    if (act === "call") e.stopPropagation();
    switch (act) {
      case "noop": return;
      case "home": S.screen = "main"; break;
      case "settings": S.screen = "settings"; break;
      case "info": S.infoOpen = !S.infoOpen; break;
      case "tab": S.tab = v as typeof S.tab; break;
      case "open": S.screen = "chat"; S.open = v; S.revealed = null; S.inputRevealed = false; S.kb = false; delete S.unread[v]; delete S.missed[v]; break;
      case "back": S.screen = "main"; S.open = null; S.revealed = null; S.kb = false; break;
      case "reveal": S.revealed = S.revealed === v ? null : v; break;
      case "eye": S.inputRevealed = !S.inputRevealed; render("input"); return;
      case "send": send(); return;
      case "zschat": S.zsChat = (el as HTMLInputElement).checked; break;
      case "zskeys": S.zsKeys = (el as HTMLInputElement).checked; break;
      case "key": S.draft += v; render("input"); return;
      case "kbdel": S.draft = [...S.draft].slice(0, -1).join(""); render("input"); return;
      case "kbshuffle": S.shuffled = shuffleRows(); render("input"); return;
      case "kbcontrast": S.contrast = (S.contrast + 1) % 3; render("input"); return;
      case "kbhide": S.kb = false; break;
      case "call": if (!S.call) startCall(v, "out"); break;
      case "accept": connect(); return;
      case "hangup": hangup(); return;
      case "speaker": if (S.call) S.call.speaker = !S.call.speaker; break;
      case "sasyes": if (S.call) S.call.sas = "ok"; break;
      case "sasno": if (S.call) S.call.sas = "bad"; break;
      case "admin": S.screen = "admin"; S.reqResult = ""; break;
      case "adminreq": S.screen = "adminReq"; S.reqResult = ""; break;
      case "approve": approveRequest(); return;
      case "rejectreq": rejectRequest(); break;
      // портал
      case "ptab": S.ptab = v as PTab; S.verified = ""; break;
      case "filter": S.filter = v; break;
      case "revoke": S.modal = { kind: "revoke", id: v, wipe: false, totp: "" }; break;
      case "restore": {
        const d = S.devices.find((x) => x.id === v)!;
        d.status = "ACTIVE"; d.wipe = undefined;
        addLog(t.actor.admin, t.aRestore, `${d.who} · ${d.model}`);
        if (d.self && S.phone === "revoked") S.phone = "ok";
        break;
      }
      case "verify": S.verified = t.chainOk(S.log.length); break;
      case "emergency": S.modal = { kind: "emergency", mode: v, typed: "", totp: "" }; break;
      case "mclose": S.modal = null; break;
      case "mrevoke": if (S.modal?.kind === "revoke") { revokeDevice(S.modal.id, S.modal.wipe); S.modal = null; } break;
      case "memergency": {
        if (S.modal?.kind !== "emergency") break;
        const wipe = S.modal.mode === "wipe";
        const list = S.devices.filter((d) => d.status !== "REVOKED");
        addLog(t.actor.admin, wipe ? t.aEmergencyWipe : t.aEmergency, `${list.length}`, true);
        list.forEach((d) => { d.status = "REVOKED"; if (wipe) d.wipe = "pending"; });
        S.phone = "revoked"; S.call = null; clearInterval(tick);
        if (wipe) later(1600, () => { list.forEach((d) => { d.wipe = "done"; d.seen = stamp(); }); addLog(t.actor.system, t.aWiped, t.me); S.phone = "wiped"; render(); });
        S.emResult = t.emDone(list.length);
        S.modal = null;
        break;
      }
    }
    render();
  });

  root.addEventListener("keydown", (e) => {
    const el = e.target as HTMLElement;
    if (el.matches("[data-input]") && e.key === "Enter") { e.preventDefault(); send(); }
    if ((el.matches(".a-card") || el.matches(".a-bb[role=button]")) && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); el.click(); }
    if (e.key === "Escape" && S.modal) { S.modal = null; render(); }
  });

  root.addEventListener("input", (e) => {
    const el = e.target as HTMLInputElement;
    if (el.matches("[data-search]")) { S.search = el.value; render("search"); return; }
    if (el.dataset.modal && S.modal) {
      if (el.dataset.modal === "wipe" && S.modal.kind === "revoke") S.modal.wipe = el.checked;
      else if (el.dataset.modal === "totp") S.modal.totp = el.value;
      else if (el.dataset.modal === "typed" && S.modal.kind === "emergency") S.modal.typed = el.value;
      render(el.type === "checkbox" ? "" : el.dataset.modal);
      return;
    }
    if (!el.matches("[data-input]")) return;
    S.draft = el.value;
    const fld = el.parentElement!;
    const ov = fld.querySelector(".a-ov");
    const need = S.zsChat && !S.inputRevealed && !!S.draft;
    if (need && !ov) fld.insertAdjacentHTML("beforeend", '<span class="a-ov"></span>');
    if (!need && ov) ov.remove();
    screen.querySelector(".a-send")?.classList.toggle("on", !!S.draft.trim());
  });

  root.addEventListener("focusin", (e) => {
    const el = e.target as HTMLElement;
    if (el.matches("[data-input]") && S.zsKeys && !S.kb) { S.kb = true; render("input"); }
  });

  // Стартова вкладка на телефоні (вузький екран): застосунок.
  root.querySelector<HTMLElement>('[data-pane="app"]')?.classList.add("is-on");
  render();
}
