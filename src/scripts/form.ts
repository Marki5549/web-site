// Форма «Запросити демо».
// Якщо в config.ts задано FORM_ENDPOINT — надсилає JSON туди (пізніше: обробник → Telegram-бот).
// Якщо ні — відкриває лист у поштовому застосунку з уже заповненим текстом.

type Umami = { track: (name: string, data?: Record<string, string>) => void };

export function initForm() {
  const form = document.querySelector<HTMLFormElement>("[data-form]");
  if (!form) return;
  const msg = form.querySelector<HTMLElement>("[data-msg]")!;
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const endpoint = form.dataset.endpoint || "";
  const email = form.dataset.email || "";

  const say = (text: string, kind: "ok" | "err" | "" = "") => {
    msg.textContent = text;
    msg.className = "form__msg" + (kind ? ` ${kind}` : "");
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (data.website) return; // пастка для ботів

    // Перевірка обов'язкових полів
    let valid = true;
    form.querySelectorAll<HTMLInputElement>("[required]").forEach((el) => {
      const ok = el.type === "checkbox" ? el.checked : el.type === "email" ? /.+@.+\..+/.test(el.value.trim()) : !!el.value.trim();
      el.setAttribute("aria-invalid", String(!ok));
      if (!ok) valid = false;
    });
    if (!valid) return say(msg.dataset.req!, "err");

    const payload = {
      name: data.name.trim(),
      company: data.company.trim(),
      email: data.email.trim(),
      phone: (data.phone || "").trim(),
      role: (data.role || "").trim(),
      size: data.size || "",
      deployment: data.deployment || "",
      message: (data.message || "").trim(),
      consent: true,
      lang: form.dataset.lang || "",
      page: location.pathname,
    };
    (window as unknown as { umami?: Umami }).umami?.track("demo-submit", { size: payload.size, deployment: payload.deployment });

    if (!endpoint) {
      say(msg.dataset.mail!);
      const body = Object.entries(payload).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
      location.href = `mailto:${email}?subject=${encodeURIComponent("SCVP demo — " + payload.company)}&body=${encodeURIComponent(body)}`;
      return;
    }

    btn.disabled = true;
    btn.firstChild!.textContent = btn.dataset.sending!;
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.status === 429) { say(msg.dataset.rate!, "err"); return; }
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say(msg.dataset.ok!, "ok");
    } catch {
      say(msg.dataset.err!, "err");
    } finally {
      btn.disabled = false;
      btn.firstChild!.textContent = btn.dataset.label!;
    }
  });
}
