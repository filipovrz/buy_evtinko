"use client";

import { FormEvent, useState } from "react";

export function ComingSoonNotify({ locale }: { locale: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err" | "loading">("idle");

  const copy =
    locale === "bg"
      ? {
          label: "Известие при отваряне",
          placeholder: "вашият@имейл.com",
          button: "Запиши ме",
          ok: "Готово — ще ви пишем при старт.",
          err: "Неуспешно. Опитайте отново.",
        }
      : {
          label: "Notify me at launch",
          placeholder: "you@email.com",
          button: "Notify me",
          ok: "Saved — we will email you at launch.",
          err: "Something went wrong. Try again.",
        };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/public/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "ok" : "err");
      if (res.ok) setEmail("");
    } catch {
      setStatus("err");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
      <label className="mb-2 block text-left text-xs font-medium uppercase tracking-[0.14em] text-ink-300">
        {copy.label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={copy.placeholder}
          className="w-full rounded-lg border border-white/15 bg-ink-950/60 px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-ink-500 focus:border-brand-400"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500 disabled:opacity-60"
        >
          {copy.button}
        </button>
      </div>
      {status === "ok" && <p className="mt-2 text-left text-sm text-accent-light">{copy.ok}</p>}
      {status === "err" && <p className="mt-2 text-left text-sm text-red-300">{copy.err}</p>}
    </form>
  );
}
