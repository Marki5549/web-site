// 18.12: промо-фільм (docs/Promo-video, v6). Час розділів — за підписами в кадрі («01 / ВЛАСНИЙ СЕРВЕР»…),
// виміряно кадрами кожні 3 с; UA і EN змонтовані по-різному (2:16 і 2:06), тому часи окремі.
// У самому фільмі розділ 06 підписано «Вуаль · Тихі клавіші» / «Veil · Silent Keys» — на сайті назва
// функції вже Zero Sight (рішення Марка 15.12).
import type { Lang } from "../i18n/ui";

export type Chapter = [number, string, string];

export const FILM_DATE = "2026-12-18";

export const FILM = {
  uk: {
    duration: 136,
    files: {
      wide: "/video/promo-uk-wide.mp4", tall: "/video/promo-uk-tall.mp4",
      wideLoop: "/video/promo-uk-wide-loop.mp4", tallLoop: "/video/promo-uk-tall-loop.mp4",
      widePoster: "/video/promo-uk-wide.jpg", tallPoster: "/video/promo-uk-tall.jpg",
      thumb: "/video/promo-uk-thumb.jpg",
    },
    eyebrow: "Відеопрезентація · 2 хвилини",
    h: "SCVP за дві хвилини: <em>від сервера до кнопки «стерти».</em>",
    lead: "Власний сервер, підпис адміністратора для кожного телефону, код безпеки в дзвінку, Zero Sight і віддалене стирання — коротко й наочно.",
    name: "SCVP за дві хвилини — відеопрезентація",
    description: "Як працює SCVP: окремий сервер компанії без ключів шифрування, апаратне підтвердження кожного телефону адміністратором, обов'язкове шифрування дзвінків ZRTP з кодом безпеки, захищені файли, Zero Sight, PIN примусу, портал і віддалене стирання.",
    videoLabel: "Відеопрезентація SCVP",
    play: "Дивитися відео",
    again: "Переглянути ще раз",
    withSound: "зі звуком",
    pause: "Пауза / відтворення",
    seek: "Перемотування",
    mute: "Звук",
    full: "На весь екран",
    close: "Закрити відео",
    chapters: [
      [0, "Власний сервер", "Конфіденційні розмови компанії на окремому сервері, де немає ключів до змісту."],
      [11.5, "Апаратна атестація", "Пароля недостатньо: новий телефон працює лише після підпису адміністратора."],
      [26.5, "Система довіри", "Зелений — перевірений колега; новий чи непідтверджений пристрій видно одразу."],
      [38.5, "ZRTP і код безпеки", "Обов'язкове наскрізне шифрування дзвінка; мікрофон відкривається після перевірки."],
      [50.5, "Файли й метадані", "Наскрізно зашифровані файли, контроль типів, прибирання EXIF, автовидалення на обох телефонах."],
      [71.5, "Zero Sight", "Листування й набір тексту приховані від чужих очей і камер: один дотик — один рядок."],
      [89.5, "AES-256 і PIN примусу", "Дані на телефоні зашифровані й не йдуть у хмару; PIN примусу тихо стирає все."],
      [107.5, "Портал, гео, Telegram", "Віддалене стирання, моніторинг сервера 24/7 і миттєві сповіщення в Telegram."],
      [125.5, "Повна конфіденційність", "SCVP — захищена корпоративна платформа зв'язку для iOS і Android."],
    ] as Chapter[],
  },
  en: {
    duration: 126,
    files: {
      wide: "/video/promo-en-wide.mp4", tall: "/video/promo-en-tall.mp4",
      wideLoop: "/video/promo-en-wide-loop.mp4", tallLoop: "/video/promo-en-tall-loop.mp4",
      widePoster: "/video/promo-en-wide.jpg", tallPoster: "/video/promo-en-tall.jpg",
      thumb: "/video/promo-en-thumb.jpg",
    },
    eyebrow: "Video presentation · 2 minutes",
    h: "SCVP in two minutes: <em>from the server to the wipe button.</em>",
    lead: "A dedicated server, the administrator’s signature for every phone, a security code in every call, Zero Sight and remote wipe — short and to the point.",
    name: "SCVP in two minutes — video presentation",
    description: "How SCVP works: a dedicated company server without encryption keys, hardware-backed approval of every phone by the administrator, mandatory ZRTP call encryption with a security code, protected files, Zero Sight, a duress PIN, the portal and remote wipe.",
    videoLabel: "SCVP video presentation",
    play: "Watch the video",
    again: "Watch again",
    withSound: "with sound",
    pause: "Pause / play",
    seek: "Seek",
    mute: "Sound",
    full: "Full screen",
    close: "Close the video",
    chapters: [
      [0, "Dedicated server", "A company’s confidential conversations on its own server, with no content keys on it."],
      [11.5, "Hardware attestation", "A password is not enough: a new phone works only after the administrator signs it."],
      [26.5, "Fail-closed trust", "Green means a verified colleague; a new or unverified device shows at once."],
      [38.5, "ZRTP and the security code", "Mandatory end-to-end call encryption; the microphone opens only after verification."],
      [50.5, "Files and metadata", "End-to-end encrypted files, file-type control, EXIF stripping, disappearing messages on both phones."],
      [65.5, "Zero Sight", "Messages and typing hidden from other eyes and cameras: one tap, one line."],
      [83.5, "AES-256 and duress PIN", "Data on the phone is encrypted and never goes to a cloud; a duress PIN silently wipes everything."],
      [98.5, "Portal, geo, Telegram", "Remote wipe, 24/7 server monitoring and instant Telegram alerts."],
      [116.5, "Total confidentiality", "SCVP — a secure corporate communication platform for iOS and Android."],
    ] as Chapter[],
  },
} satisfies Record<Lang, unknown>;
