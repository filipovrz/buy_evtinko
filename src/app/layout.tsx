import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getComingSoonConfig, isComingSoonExemptPath } from "@/lib/coming-soon";

export const metadata: Metadata = {
  title: {
    default: "Buy Software | Auctions Evtinko Ltd.",
    template: "%s | Auctions Evtinko Ltd.",
  },
  description:
    "Дигитален магазин за софтуер, апликации, приложения и файлове. Сигурно онлайн плащане и автоматично изтегляне. Auctions Evtinko Ltd.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://buy-software.evtinko-bg.com"
  ),
  openGraph: {
    title: "Buy Software | Auctions Evtinko Ltd.",
    description: "Купете софтуер и файлове онлайн — карта, PayPal, ePay.bg",
    siteName: "Buy Software — Auctions Evtinko Ltd.",
    locale: "bg_BG",
    type: "website",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const pathname = h.get("x-pathname") || "/";
  const comingSoon = await getComingSoonConfig();

  if (comingSoon.enabled && !isComingSoonExemptPath(pathname)) {
    redirect("/coming-soon");
  }

  const bareChrome = pathname === "/coming-soon" || pathname.startsWith("/coming-soon/");

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <Providers>
          {bareChrome ? (
            children
          ) : (
            <>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </>
          )}
        </Providers>
        <Script src="/i18n-account-fix.js" strategy="afterInteractive" />
        <Script src="/cs-gate.js" strategy="afterInteractive" />
        <Script src="/cs-countdown.js" strategy="afterInteractive" />
        <Script src="/admin-countdown-settings.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
