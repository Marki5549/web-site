// Питання й відповіді FAQ — єдине джерело для сторінки, структурованих даних (FAQPage) і llms-full.txt.
import type { Lang } from "../i18n/ui";

export type FaqGroup = [string, [string, string][]];

export const FAQ: Record<Lang, FaqGroup[]> = {
  uk: [
  ["Про продукт", [
    ["Що таке SCVP?", "SCVP (Secure Corporate Voice Platform) — корпоративний захищений зв'язок: голосові дзвінки й повідомлення один-на-один з файлами для організацій, де розмови конфіденційні, зокрема юридичних, фінансових і керівних команд. Зміст шифрується на пристроях і розшифровується лише на пристроях співрозмовників, а сервер ключів не має. Продукт складається із застосунку SCVPPhone для iOS і Android, порталу адміністратора компанії та виділеного сервера для кожної компанії."],
    ["Для кого призначений SCVP?", "Для організацій, у яких витік розмов має ціну: юридичних фірм, фінансових компаній, керівних команд. SCVP не призначений для масового споживача — доступ видає адміністратор компанії, а співробітники бачать у довіднику лише колег своєї компанії."],
    ["На яких платформах працює SCVPPhone?", "На iOS (від версії 16.6) і Android (від версії 8.0). Керування користувачами й пристроями відбувається в веб-порталі адміністратора з обов'язковою двофакторною автентифікацією."],
    ["Як розгортається SCVP?", "Один сервер — одна компанія. Є дві моделі: Hosted, коли сервер тримає постачальник, і Sovereign, коли сервер працює в інфраструктурі клієнта. В обох моделях ключів шифрування змісту на сервері немає. Ліцензування — за кількістю одночасно активних пристроїв."],
  ]],
      ["Довіра", [
        ["Чи може постачальник або власник сервера прослухати дзвінок?", "Ні: ключі розмови створюють і тримають лише два телефони (ZRTP), сервер пересилає зашифровані пакети. Щоб втрутитися, сервер мав би підмінити ключі — тоді коди безпеки на телефонах не збіглися б. Тому звіряйте код у кожному дзвінку."],
        ["Чи читає сервер повідомлення?", "Ні. Повідомлення шифруються на телефоні під кожен пристрій отримувача (окремий ключ для кожного повідомлення). Сервер зберігає нечитабельний шифротекст лише до доставки, максимум 7 днів, потім видаляє. Історії на сервері немає."],
        ["Що сервер про нас знає?", "Метадані: хто з ким і коли спілкується, тривалість, розміри повідомлень і файлів, IP-адреси, список користувачів компанії. Зміст — ні."],
        ["А якщо сервер зламають?", "Зловмисник отримає метадані, довідник і службові паролі підключення. Записаних розмов і листування там немає. Активну підміну ключів видно через звірку коду; про новий пристрій співрозмовника застосунок попереджає і просить підтвердити перше повідомлення."],
        ["Чи бачать щось Apple і Google?", "Що телефону надіслано сповіщення і коли. У сповіщенні про повідомлення немає ні тексту, ні відправника. У сповіщенні про дзвінок — лише внутрішній номер того, хто дзвонить, без імені: ім'я телефон бере зі свого списку контактів."],
        ["Хто має доступ до сервера?", "Hosted — постачальник (технічно, але без ключів змісту); входи на сервер видно в журналі й Telegram. Sovereign — лише ви. Журнал і сповіщення — це прозорість і тривога про вторгнення, а не доказ, що постачальник нічого не робить на сервері."],
      ]],
      ["Інциденти", [
        ["Телефон вкрали. Що робити?", "Відкличте пристрій у порталі («Пристрої» → «Відкликати», за потреби — з «Також стерти дані»). Доступ до дзвінків і чату він втрачає одразу. Стирання: Android — зазвичай за секунди, якщо в мережі; iPhone — щойно відкриють застосунок. Телефон, який більше не підключиться, стерти неможливо. Якщо стояли PIN і посилений захист — дані на диску зашифровані ключем, якого без PIN немає."],
        ["Мене змушують розблокувати телефон.", "Заздалегідь налаштуйте «PIN видалення»: введений замість звичайного, він миттєво стирає застосунок без жодного повідомлення. Сервер не знає і не показує, чи це було під тиском, чи кнопкою. Адміністратор може заборонити цю функцію для всієї компанії."],
        ["Що буде, якщо сервер впаде?", "Дзвінки й чат не працюватимуть до відновлення; повідомлення, відправлені під час збою, лишаться в черзі на телефоні, поки застосунок відкритий. Сторож у Telegram повідомить про зникнення сервера."],
      ]],
      ["Користування", [
        ["Чи можна відновити листування на новому телефоні?", "Ні. Листування існує лише на телефонах — це прямий наслідок того, що сервер його не зберігає."],
        ["Як довго зберігаються повідомлення на телефоні?", "Строк автовидалення задається в розмові (за замовчуванням 12 днів після прочитання, 24 дні непрочитані). Повідомлення видаляє сам телефон. Знімки екрана й копії поза застосунком не прибираються."],
        ["Чи є групові чати й відеодзвінки?", "Ні. Зараз — дзвінки і чат 1-на-1 з файлами."],
        ["Як переконатися, що шифрування справді працює, не довіряючи вам?", "Звіряйте код безпеки в кожному дзвінку. Для чату — «Подзвонити і звірити код» у «Безпеці розмови». Для технічної перевірки — запишіть трафік власного телефона (роздача Wi-Fi з ноутбука + Wireshark): там лише TLS і SRTP. «Перевірка шифрування» в порталі показує те саме з боку сервера — це зручно, але не незалежний доказ."],
      ]],
    ],
  en: [
  ["About the product", [
    ["What is SCVP?", "SCVP (Secure Corporate Voice Platform) is secure corporate communication: voice calls and one-to-one messaging with files for organisations whose conversations are confidential, including legal, financial and executive teams. Content is encrypted on the devices and decrypted only on the other party’s devices, and the server holds no keys. The product consists of the SCVPPhone app for iOS and Android, an administrator portal for the company and a dedicated server for every company."],
    ["Who is SCVP for?", "For organisations where a leak of conversations has a price: law firms, financial companies, executive teams. SCVP is not aimed at mass consumers — access is issued by the company administrator, and employees see only their own company’s colleagues in the directory."],
    ["Which platforms does SCVPPhone run on?", "On iOS (16.6 and later) and Android (8.0 and later). Users and devices are managed in a web administrator portal with mandatory two-factor authentication."],
    ["How is SCVP deployed?", "One server — one company. There are two models: Hosted, where the provider runs the server, and Sovereign, where the server runs in the customer’s infrastructure. In both models there are no content encryption keys on the server. Licensing is by the number of simultaneously active devices."],
  ]],
      ["Trust", [
        ["Can the provider or the server owner listen to a call?", "No: the conversation keys are created and held only by the two phones (ZRTP); the server relays encrypted packets. To interfere, the server would have to substitute keys — then the security codes on the phones would not match. That is why you compare the code on every call."],
        ["Does the server read messages?", "No. Messages are encrypted on the phone for each recipient device (a separate key for every message). The server keeps unreadable ciphertext only until delivery, at most 7 days, then deletes it. There is no history on the server."],
        ["What does the server know about us?", "Metadata: who talks to whom and when, duration, sizes of messages and files, IP addresses, the company’s user list. Not the content."],
        ["What if the server is compromised?", "The attacker gets metadata, the directory and connection credentials. There are no recorded calls or conversations there. Active key substitution shows up in code verification; the app warns about a contact’s new device and asks to confirm the first message."],
        ["Do Apple and Google see anything?", "That a notification was sent to a phone, and when. A message notification carries neither text nor sender. A call notification carries only the caller’s internal number, without a name: the phone takes the name from its own contact list."],
        ["Who has access to the server?", "Hosted — the provider (technically, but without content keys); server sign-ins are visible in the log and in Telegram. Sovereign — only you. The log and notifications are transparency and an intrusion alarm, not proof that the provider does nothing on the server."],
      ]],
      ["Incidents", [
        ["A phone was stolen. What do I do?", "Revoke the device in the portal (Devices → Revoke, with Also wipe data if needed). It loses access to calls and chat at once. Wipe: Android usually within seconds if online; iPhone as soon as the app is opened. A phone that never connects again cannot be wiped. With a PIN and enhanced protection, data on disk is encrypted with a key that doesn’t exist without the PIN."],
        ["I’m being forced to unlock my phone.", "Set up a wipe PIN in advance: entered instead of the normal one, it instantly erases the app without any message. The server neither knows nor shows whether it was under duress or the button. The administrator can disallow this feature for the whole company."],
        ["What happens if the server goes down?", "Calls and chat stop until it recovers; messages sent during the outage stay queued on the phone while the app is open. The Telegram watchdog alerts you that the server has gone silent."],
      ]],
      ["Everyday use", [
        ["Can I restore conversations on a new phone?", "No. Conversations exist only on the phones — a direct consequence of the server not storing them."],
        ["How long are messages kept on the phone?", "The disappearing-message lifetime is set per conversation (by default 12 days after reading, 24 days unread). The phone deletes them itself. Screenshots and copies outside the app are not removed."],
        ["Are there group chats and video calls?", "No. Currently: one-to-one calls, and chat with files."],
        ["How can I check encryption works without trusting you?", "Compare the security code on every call. For chat — “Call and verify the code” in Conversation security. For a technical check, capture your own phone’s traffic (a Wi-Fi hotspot from a laptop + Wireshark): you’ll see only TLS and SRTP. The portal’s Encryption check shows the same from the server side — handy, but not independent proof."],
      ]],
    ],
};
