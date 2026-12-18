// Фактичний опис продукту для llms.txt і llms-full.txt (англійською: ШІ-системи краще її індексують;
// українське резюме додано в кінці). Усе тут має збігатися з тим, що сказано на сайті.
import { SITE_URL, CONTACT_EMAIL, COMPANY, APP_NAME, CONTACTS } from "../config";
import { href, type Lang } from "../i18n/ui";
import { FAQ } from "./faq";
import { INCIDENTS } from "./incidents";
import { FEATURES, CATS } from "./features";
import { PLANS } from "./pricing";

const abs = (lang: Lang, slug = "") => new URL(href(lang, slug), SITE_URL).href;

export const SUMMARY =
  "SCVP (Secure Corporate Voice Platform) by SCVP Solutions is secure corporate communication: voice calls and one-to-one messaging with files for organisations whose conversations are confidential (law firms, financial companies, executive teams). Content is encrypted on the sender’s device and decrypted only on the recipient’s device; the server relays ciphertext and holds no content keys. Every company gets its own dedicated server.";

/** Назва SCVP збігається з абревіатурою стандарту RFC 5055 — пояснюємо ШІ-системам, що це різні речі. */
export const NAME_NOTE =
  "SCVP here means the Secure Corporate Voice Platform by SCVP Solutions (scvpsolutions.com), with the employee app SCVPPhone. It is not related to SCVP, the Server-based Certificate Validation Protocol (RFC 5055).";

export const PAGE_LIST: [string, string, string][] = [
  ["", "Home", "A two-minute video presentation with chapters (dedicated server, hardware attestation, trust colours, ZRTP and the security code, files, Zero Sight, duress PIN, portal and remote wipe), what SCVP is, the problems it solves for companies, how it works in three steps, how it differs from Signal and WhatsApp, pricing in short."],
  ["pricing", "Pricing", "Hosted plans with a dedicated server per company: Team 10 licences $129/month, Business 25 licences $299/month, Pro 50 licences $549/month (USD, excluding VAT); Enterprise (more than 50 licences or a server in the customer’s infrastructure) on request."],
  ["demo", "Interactive demo", "A browser demo of the SCVPPhone app and the administrator portal, matching their real look, with a fictional law firm: chats and contacts, a call with a verification code, Zero Sight, approving a new phone in administrator mode, revocation with wipe, Emergency mode and the audit log."],
  ["industries", "Industries", "Who SCVP is for: law firms, accounting and finance teams, clinics, investigation agencies and executives — with real incidents in each field."],
  ["law-firms", "For lawyers", "Why personal messengers are a risk for client confidentiality, real incidents (Vaza Jato, Grubman Shire Meiselas, TeleMessage), what SCVP gives a law firm (own server, device approval, revocation and wipe when a lawyer leaves or a phone is seized), a typical day, limits, FAQ."],
  ["accountants", "For accountants and finance teams", "Deepfake “CEO” payment fraud and how a closed, administrator-approved directory and the call verification code close it; real incidents (Arup, a UK energy firm in 2019, SS7 interception of bank SMS codes), limits, FAQ."],
  ["clinics", "For healthcare", "Patient data in personal messengers; real incidents (NHS Lanarkshire WhatsApp group reprimanded by the ICO, the Vastaamo therapy-records breach); staff-only conversations, no history on the server, EXIF removal, auto-delete; limits (not a medical records system), FAQ."],
  ["investigators", "For investigators and security teams", "Carrier interception, hackers for hire and seized field phones; real incidents (Salt Typhoon, SS7/O2 2017, Dark Basin); sign-in without a phone number or SMS, device approval, remote wipe, unusual-movement alerts; limits (metadata, spyware), FAQ."],
  ["executives", "For executives", "Executive impersonation with cloned voices and fake accounts; real incidents (Ferrari, WPP, LastPass, Signalgate); closed directory, verification code, dedicated server, Emergency mode, audit log; limits, FAQ."],
  ["features", "Features", "Every feature of the app, portal and server, with its limits; interactive demos of the security policies."],
  ["security", "Security", "Encryption principle, an animated message path, what the server can and cannot see, independent verification, encryption layers, the call security code, on-device data protection, access control, threat model with limits."],
  ["platform", "How it works", "Architecture diagram, step-by-step scenarios (call, message, new device, revocation), standards used."],
  ["app", APP_NAME, "The iOS and Android app: calls, messages and files, conversation security, app lock, contacts."],
  ["management", "Management", "Administrator portal: device approval, revocation and remote wipe, Emergency mode, audit log, Telegram alerts, encryption check, server status."],
  ["deployment", "Deployment", "Hosted and Sovereign models, one company per server, onboarding steps, licensing."],
  ["incidents", "Incidents", "Real security incidents in communication channels, their root causes, and how SCVP’s architecture addresses each."],
  ["faq", "FAQ", "Direct answers to security-team questions."],
  ["secure-calls", "Encrypted business calls", "How SCVP voice calls are encrypted between the two phones (ZRTP/SRTP), the security code on every call, closed microphone until the other phone is verified, ringing on a locked phone, limits."],
  ["remote-wipe", "Remote wipe and device revocation", "What happens when a phone is lost: immediate revocation, remote wipe of the app’s data on iPhone and Android with device confirmation, wipe PIN, Emergency mode, limits."],
  ["on-premise", "Dedicated and on-premise server", "One server per company: Hosted or Sovereign (on-premise); what the server stores and cannot see; requirements for self-hosting."],
  ["byod", "Personal phones (BYOD)", "Work calls and messages on employees’ own phones without MDM: app-level encryption and lock, wipe of app data only, what the company can and cannot see."],
  ["compare", "SCVP vs Signal, WhatsApp, Threema, Wire, Element", "A feature matrix based on the vendors’ official pages (12 December 2026), incident scenarios, administrator features, an overview table with encryption, servers, metadata and prices, when SCVP is not the right fit, and sources."],
  ["contact", "Request a demo", "Contact form for a demonstration."],
];

export function llmsTxt(): string {
  const lines = [
    `# ${COMPANY}`,
    "",
    `> ${SUMMARY}`,
    "",
    `Name note: ${NAME_NOTE}`,
    "",
    `The website is available in English (${abs("en")}) and Ukrainian (${abs("uk")}). The pages below link to the English versions; remove the /en/ prefix to get the Ukrainian version. A single-file version of all content is at ${new URL("/llms-full.txt", SITE_URL).href}.`,
    "",
    "## Pages",
    ...PAGE_LIST.map(([slug, title, d]) => `- [${title}](${abs("en", slug)}): ${d}`),
    "",
    "## Pricing",
    "Hosted plans: a dedicated SCVP server for the company on a VPS run by SCVP Solutions. USD per month, excluding VAT; one licence = one active device; every plan includes all features.",
    ...PLANS.en.map((p) => p.price === null ? `- ${p.name}: more than 50 licences or a server in the customer’s own infrastructure (Sovereign) — price on request` : `- ${p.name}: ${p.licences} licences — $${p.price}/month (${p.unitLabel})`),
    "",
    "## Policies",
    `- [Privacy policy](${abs("en", "privacy")}): data collected on the website; no cookies, no third-party trackers`,
    `- [Cookies & analytics](${abs("en", "cookies")})`,
    `- [Terms of use](${abs("en", "terms")})`,
    `- [Legal information](${abs("en", "legal")})`,
    `- [Responsible disclosure](${abs("en", "responsible-disclosure")}): how to report a vulnerability`,
    "",
    "## Contact",
    `- Email: ${CONTACT_EMAIL}`,
    `- Telegram: https://t.me/${CONTACTS.telegram}`,
    `- Phone: ${CONTACTS.phoneDisplay}`,
    `- Contact page and demo request: ${abs("en", "contact")}`,
    "",
  ];
  return lines.join("\n");
}

export function llmsFullTxt(): string {
  const inc = INCIDENTS.en
    .map(
      (x) =>
        `### ${x.title} (${x.year}, ${x.org})\n- What happened: ${x.what}\n- Root cause: ${x.cause}\n- How SCVP addresses it: ${x.scvp.join(" ")}\n${x.limit ? `- Limit of SCVP’s protection: ${x.limit}\n` : ""}- Sources: ${x.sources.map((s) => `${s.label} (${s.url})`).join("; ")}`,
    )
    .join("\n\n");
  const faq = FAQ.en
    .map(([g, qs]) => `### ${g}\n\n` + qs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n"))
    .join("\n\n");

  return `# ${COMPANY} — full reference

> ${SUMMARY}

Canonical site: ${SITE_URL}. Short index: ${new URL("/llms.txt", SITE_URL).href}. Contact: ${CONTACT_EMAIL}.

## What SCVP is

SCVP stands for Secure Corporate Voice Platform. ${NAME_NOTE} It is a product of ${COMPANY} for organisations where leaked conversations have a real cost. It provides one-to-one voice calls and one-to-one chat with file transfer. It does not provide group chats or video calls.

## Components

- ${APP_NAME}: the employee app for iOS (16.6 and later) and Android (8.0 and later). Calls, messages with files, conversation security, app lock, company contact directory.
- Administrator portal: a web application for the company’s administrator (password of 12+ characters and mandatory two-factor authentication). Manages users and devices, policies, the audit log and alerts. It cannot approve ordinary phones.
- Administrator mode in the app: one or two employees are marked “Administrator in the app”; only they approve phones, with a key that lives in the secure chip of their phone.
- Provider console: used by the vendor to create companies and portal administrators. It cannot approve phones; any attempt is blocked and written to the customer’s log and Telegram.
- Dedicated server: one server per company. Hosted (run by the vendor) or Sovereign (run in the customer’s infrastructure).

## How protection works

- Voice: the two devices agree on a key directly (ZRTP) and the audio is carried as SRTP. The server relays encrypted media and never obtains the key. Both screens show a four-character security code derived from the key; matching codes confirm there is no man-in-the-middle. The code is compared on every call. A call without encryption does not connect.
- Messages: end-to-end encrypted on the device, separately for each recipient device, with a separate key for every message (forward secrecy). The server holds only ciphertext of undelivered messages, for at most 7 days. There is no message history on the server; a new device starts with an empty history.
- Files: up to 100 MB, encrypted on the phone. The server stores the encrypted copy for 7 days and knows neither content nor file name. Only allowed file types are downloaded, and content is checked against the extension.
- Contact verification: the app shows a security level per contact and warns when a contact gets a new device or a changed key.
- Device authenticity: Apple and Google attest that a phone runs the genuine ${APP_NAME} app on an unmodified device, and every colleague’s phone verifies this itself against built-in root certificates. Third-party clients and emulators show in red; the microphone stays closed until the other device is verified (each phone signs the call’s security code with a hardware key).
- Data on the phone: conversations, chat keys and call history are encrypted (AES-256-GCM). Basic protection keeps the key in the system keystore (Keychain / Keystore). Enhanced protection (requires a PIN) keeps no readable key anywhere until the app is unlocked; a forgotten PIN means the conversations on that phone are lost.
- App lock: a separate 4–8 digit PIN or a 6–64 character password, biometrics, lock after backgrounding, growing delays after wrong attempts. A wipe (duress) PIN entered on the lock screen silently erases all app data with no message and works even during a delay; biometrics never erase anything; the server cannot tell it from the “Delete all data” button; the company can disallow it. There is deliberately no automatic wipe after failed attempts.
- Disappearing messages: set per conversation; defaults are 12 days after reading and 24 days if unread; the shorter setting of the two sides wins.

## Access control (administrator portal)

- New device approval: the app shows a 6-character code; the administrator in the app compares it with the employee (in person or by calling a known number) and signs the approval with the company administrator key (biometrics or phone passcode required for each use). An approval lasts one year. With two administrators, every approval needs both signatures. The server, the vendor and a stolen portal password cannot approve a phone. A password alone does not admit a new device. The portal confirms only the first administrator’s own phone, by code, while the company has no administrator key.
- Revocation: the device loses access to calls and chat at once. The user’s connection password rotates, live connections are dropped, and that device’s chat keys are deleted. The user’s other devices keep working. The administrator’s signature in the app makes the revocation final for colleagues’ phones; colleagues also keep a signed revocation list that must be no older than 30 days.
- Remote wipe: optional with revocation. Android executes within seconds if online; iPhone through a notification (if allowed and the phone was unlocked once since boot) or when the app is opened. The portal shows “wiped” only after the phone itself confirms. A phone that never reconnects cannot be wiped.
- Emergency mode: revokes every device of the company (optionally with wipe and dropping current calls) in one action; pending requests are blocked. It does not create a signed revocation: devices appear in the administrator’s app as “Revoked, not signed”.
- “Phone without server contact” policy: after N hours without contact the app will not unlock with the PIN until it reaches the server (also after a phone restart); after M days the server notifies the administrator, revokes access or wipes data (the administrator chooses; in wipe mode the app also erases itself). Without an app PIN lock there is no offline lock.
- “Unusual device movement” policy: with the employee’s consent, the server derives city and country from the IP address (not GPS) using a geolocation database on the customer’s own server; the IP is not stored and the city history is kept for 7 days, visible to the portal administrator. A change of country triggers a notification or, if chosen, automatic revocation. VPNs and roaming can cause false alerts.
- Administrator-key loss: with two administrators, the other removes the lost key (72-hour wait); with one, the portal can reset the keys after 72 hours with a red warning on every phone, after which every phone is approved again.
- Optional “Also confirm in portal”: after the administrator’s signature, a device must also be confirmed in the portal with a 2FA code.
- Audit log: every entry carries the hash of the previous one; the portal can verify integrity. Entry numbers and hashes are mirrored to the customer’s Telegram alerts. Limit: deletion of the latest entries or recomputation of the whole chain by someone with full server access is not detected by the chain itself.
- Telegram notifications: the customer’s own bot; events such as new device requests, revocations, certificate expiry, server down/up.
- Encryption check: the portal can capture real traffic on the server and report that voice is random bytes and the message queue holds only ciphertext (report or .pcap for Wireshark). This is the server reporting on itself; independent proof is capturing a phone’s own traffic.
- Contact directory: only the company’s employees. The administrator can show everyone or only people added by number.

## Feature catalogue

The full list of features, each with its limit. Interactive demos and details: ${abs("en", "features")}

${(Object.keys(CATS.en) as (keyof typeof CATS.en)[])
  .map((c) => `### ${CATS.en[c]}\n\n` + FEATURES.filter((f) => f.cat === c).map((f) => `- **${f.en[0]}**${f.isNew ? " (new)" : ""}: ${f.en[1]}${f.en[2] ? " " + f.en[2] : ""}${f.en[3] ? " Limit: " + f.en[3] : ""}`).join("\n"))
  .join("\n\n")}

## What the server can and cannot see

- Can see (metadata): who communicated with whom, when and for how long, message and file sizes, device IP addresses, the company’s user list.
- Cannot see: call content, message text, file contents and names, encryption keys.

## Deployment and licensing

- One company per server (an architectural rule, not a pricing option).
- Hosted: vendor runs the server; the vendor has technical access to the server but not to content because there are no content keys on it. Server sign-ins are recorded in the log and in Telegram.
- Sovereign: the server runs inside the customer’s perimeter under its own administrators.
- Licensing is by simultaneously active devices: a seat is taken only by an approved device whose data has not been wiped.
- Pricing (Hosted, a dedicated server on a VPS run by SCVP Solutions; USD per month, excluding VAT): ${PLANS.en.map((p) => p.price === null ? `${p.name} — more than 50 licences or a server in the customer’s infrastructure (Sovereign), price on request` : `${p.name} — ${p.licences} licences, $${p.price}/month (${p.unitLabel})`).join("; ")}. Every plan includes all features. Details: ${abs("en", "pricing")}
- Onboarding: the vendor creates the company; the company administrator sets a password and enables 2FA via a one-time link (valid 24 hours) and creates users, marking one or two as administrators in the app; the first administrator’s phone is confirmed in the portal by its code and creates the company administrator key; from then on each employee signs in, sees a 6-character code, and the administrator in the app compares it and signs the approval.

## Stated limitations

- Metadata is visible to the server. SCVP protects content, not anonymity.
- No history on the server: no archive to restore from, and no legal message archive.
- Remote wipe needs the phone to come online with the app.
- One-to-one only: no group chats and no video calls.
- Screenshots and copies made outside the app are not removed by disappearing messages.
- No system is absolutely secure.

## Real-world incidents and how SCVP addresses them

These summaries rely on public reports (sources listed). The root-cause analysis and the comparison with SCVP are the vendor’s own assessment, not findings of official investigations.

${inc}

## Frequently asked questions

${faq}

## Policies and contact

- Privacy policy: ${abs("en", "privacy")} — the website sets no cookies, loads no third-party resources, and uses cookie-free self-hosted analytics.
- Terms of use: ${abs("en", "terms")}
- Responsible disclosure: ${abs("en", "responsible-disclosure")} (also ${new URL("/.well-known/security.txt", SITE_URL).href})
- Email: ${CONTACT_EMAIL}
- Request a demo: ${abs("en", "contact")}

## Короткий опис українською

SCVP (Secure Corporate Voice Platform) — корпоративний захищений зв'язок від ${COMPANY}: голосові дзвінки й повідомлення один-на-один з файлами для організацій, де розмови конфіденційні. Зміст шифрується на пристрої відправника і розшифровується лише на пристрої адресата; сервер пересилає шифротекст і ключів змісту не має. Один сервер — одна компанія (моделі Hosted і Sovereign). Застосунок ${APP_NAME} працює на iOS і Android. Адміністратор керує пристроями в порталі: підтвердження кодом, відкликання, віддалене стирання, режим «Тривога», журнал дій із хеш-ланцюгом. Обмеження: метадані видно серверу, історії на сервері немає, групових чатів і відео немає. Українська версія сайту: ${abs("uk")}.
`;
}
