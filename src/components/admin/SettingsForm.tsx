"use client";

import { FormEvent, useState } from "react";
import { useI18n } from "@/i18n/use-i18n";

export function SettingsForm({ initial }: { initial: Record<string, string> }) {
  const { t } = useI18n();
  const [form, setForm] = useState({
    coming_soon_enabled: initial.coming_soon_enabled ?? "0",
    coming_soon_title_en: initial.coming_soon_title_en || "Coming soon",
    coming_soon_title_bg: initial.coming_soon_title_bg || "Очаквайте скоро",
    coming_soon_message_en:
      initial.coming_soon_message_en ||
      "Buy Software by Auctions Evtinko Ltd. is preparing a secure digital store for software, apps and files. Online payments in EUR — card, PayPal and ePay.bg.",
    coming_soon_message_bg:
      initial.coming_soon_message_bg ||
      "Buy Software от Auctions Evtinko Ltd. подготвя сигурен дигитален магазин за софтуер, апликации и файлове. Онлайн плащания в EUR — карта, PayPal и ePay.bg.",
    coming_soon_eta_en:
      initial.coming_soon_eta_en || "We are finishing the catalog and payment setup.",
    coming_soon_eta_bg:
      initial.coming_soon_eta_bg || "Довършваме каталога и настройките за плащане.",
    coming_soon_countdown_at: initial.coming_soon_countdown_at || "",
    site_tagline: initial.site_tagline || "",
    support_email: initial.support_email || "",
    support_phone: initial.support_phone || "",
    company_address: initial.company_address || "",
    vat_note: initial.vat_note || "",
    footer_text: initial.footer_text || "",
  });
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setMsg(res.ok ? t.common.success : t.common.error);
  }

  const enabled = form.coming_soon_enabled === "1";

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-8">
      <section className="space-y-4 rounded-2xl border border-ink-100 bg-white p-6">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink-950">{t.admin.comingSoonTitle}</h2>
          <p className="mt-1 text-sm text-ink-500">{t.admin.comingSoonHint}</p>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-ink-100 bg-ink-50 px-4 py-3">
          <span className="text-sm font-medium text-ink-800">{t.admin.comingSoonToggle}</span>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            onClick={() =>
              setForm((f) => ({ ...f, coming_soon_enabled: f.coming_soon_enabled === "1" ? "0" : "1" }))
            }
            className={`relative h-7 w-12 shrink-0 rounded-full transition ${
              enabled ? "bg-brand-600" : "bg-ink-300"
            }`}
          >
            <span
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition ${
                enabled ? "left-5" : "left-0.5"
              }`}
            />
          </button>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">{t.admin.comingSoonTitleEn}</label>
            <input
              className="input"
              value={form.coming_soon_title_en}
              onChange={(e) => setForm((f) => ({ ...f, coming_soon_title_en: e.target.value }))}
            />
          </div>
          <div>
            <label className="label">{t.admin.comingSoonTitleBg}</label>
            <input
              className="input"
              value={form.coming_soon_title_bg}
              onChange={(e) => setForm((f) => ({ ...f, coming_soon_title_bg: e.target.value }))}
            />
          </div>
        </div>

        <div>
          <label className="label">{t.admin.comingSoonMessageEn}</label>
          <textarea
            className="input min-h-[88px]"
            value={form.coming_soon_message_en}
            onChange={(e) => setForm((f) => ({ ...f, coming_soon_message_en: e.target.value }))}
          />
        </div>
        <div>
          <label className="label">{t.admin.comingSoonMessageBg}</label>
          <textarea
            className="input min-h-[88px]"
            value={form.coming_soon_message_bg}
            onChange={(e) => setForm((f) => ({ ...f, coming_soon_message_bg: e.target.value }))}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">{t.admin.comingSoonEtaEn}</label>
            <input
              className="input"
              value={form.coming_soon_eta_en}
              onChange={(e) => setForm((f) => ({ ...f, coming_soon_eta_en: e.target.value }))}
            />
          </div>
          <div>
            <label className="label">{t.admin.comingSoonEtaBg}</label>
            <input
              className="input"
              value={form.coming_soon_eta_bg}
              onChange={(e) => setForm((f) => ({ ...f, coming_soon_eta_bg: e.target.value }))}
            />
          </div>
        </div>

        <div>
          <label className="label">{t.admin.comingSoonCountdown}</label>
          <input
            type="datetime-local"
            className="input"
            value={form.coming_soon_countdown_at}
            onChange={(e) => setForm((f) => ({ ...f, coming_soon_countdown_at: e.target.value }))}
          />
          <p className="mt-1 text-xs text-ink-500">{t.admin.comingSoonCountdownHint}</p>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-xl font-semibold text-ink-950">{t.admin.generalSettings}</h2>
        {(
          [
            "site_tagline",
            "support_email",
            "support_phone",
            "company_address",
            "vat_note",
            "footer_text",
          ] as const
        ).map((key) => (
          <div key={key}>
            <label className="label">{key}</label>
            <input
              className="input"
              value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            />
          </div>
        ))}
      </section>

      {msg && <p className="text-sm text-accent">{msg}</p>}
      <button type="submit" className="btn-primary">
        {t.admin.save}
      </button>
    </form>
  );
}
