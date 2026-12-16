import Link from "next/link";
import { redirect } from "next/navigation";
import { getComingSoonConfig } from "@/lib/coming-soon";
import { getServerDictionary } from "@/i18n/server";
import { ComingSoonNotify } from "@/components/ComingSoonNotify";
import { ComingSoonCountdown } from "@/components/ComingSoonCountdown";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const cfg = await getComingSoonConfig();
  if (!cfg.enabled) {
    return { title: "Buy Software | Auctions Evtinko Ltd." };
  }
  const { locale } = await getServerDictionary();
  const title = locale === "bg" ? cfg.titleBg : cfg.titleEn;
  return {
    title: `${title} | Buy Software`,
    robots: { index: false, follow: false },
  };
}

export default async function ComingSoonPage() {
  const cfg = await getComingSoonConfig();
  // Route stays registered, but when Coming soon is OFF it must not look like the store is closed
  if (!cfg.enabled) {
    redirect("/");
  }
  const { locale } = await getServerDictionary();
  const title = locale === "bg" ? cfg.titleBg : cfg.titleEn;
  const message = locale === "bg" ? cfg.messageBg : cfg.messageEn;
  const eta = locale === "bg" ? cfg.etaBg : cfg.etaEn;

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-ink-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-90" />
      <div className="pointer-events-none absolute inset-0 bg-surface-grain opacity-30" />
      <div className="pointer-events-none absolute inset-0 hero-shimmer" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

      <header className="relative z-10 container-page flex items-center justify-between py-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent text-sm font-bold shadow-lg shadow-brand-500/30">
            AE
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight">Buy Software</span>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-ink-400">
              Auctions Evtinko Ltd.
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link
            href="/login"
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-200 transition hover:border-white/30 hover:bg-white/10"
          >
            {locale === "bg" ? "Админ вход" : "Admin login"}
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-20 pt-8 text-center">
        <p className="mb-5 animate-fade-up text-xs font-semibold uppercase tracking-[0.28em] text-brand-200">
          buy-software.evtinko-bg.com
        </p>
        <h1 className="animate-fade-up font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl [animation-delay:60ms]">
          {title}
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ink-300 sm:text-lg [animation-delay:120ms]">
          {message}
        </p>
        {eta ? (
          <p className="mt-4 max-w-lg animate-fade-up text-sm text-ink-400 [animation-delay:180ms]">{eta}</p>
        ) : null}

        {cfg.countdownAt ? (
          <div className="w-full max-w-lg animate-fade-up [animation-delay:200ms]">
            <ComingSoonCountdown targetIso={cfg.countdownAt} locale={locale} />
          </div>
        ) : null}

        <div className="mt-10 w-full max-w-md animate-fade-up [animation-delay:240ms]">
          <ComingSoonNotify locale={locale} />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.18em] text-ink-500 animate-fade-up [animation-delay:300ms]">
          <span>EUR</span>
          <span className="h-1 w-1 rounded-full bg-ink-600" />
          <span>Card</span>
          <span className="h-1 w-1 rounded-full bg-ink-600" />
          <span>PayPal</span>
          <span className="h-1 w-1 rounded-full bg-ink-600" />
          <span>ePay.bg</span>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-5 text-center text-xs text-ink-500">
        © {new Date().getFullYear()} Auctions Evtinko Ltd.
      </footer>
    </div>
  );
}
