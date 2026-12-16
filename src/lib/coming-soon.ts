import { prisma } from "@/lib/prisma";

export type ComingSoonConfig = {
  enabled: boolean;
  titleEn: string;
  titleBg: string;
  messageEn: string;
  messageBg: string;
  etaEn: string;
  etaBg: string;
  /** ISO datetime string for public countdown; empty = hidden */
  countdownAt: string;
};

const DEFAULTS: ComingSoonConfig = {
  enabled: false,
  titleEn: "Coming soon",
  titleBg: "Очаквайте скоро",
  messageEn:
    "Buy Software by Auctions Evtinko Ltd. is preparing a secure digital store for software, apps and files. Online payments in EUR — card, PayPal and ePay.bg.",
  messageBg:
    "Buy Software от Auctions Evtinko Ltd. подготвя сигурен дигитален магазин за софтуер, апликации и файлове. Онлайн плащания в EUR — карта, PayPal и ePay.bg.",
  etaEn: "We are finishing the catalog and payment setup.",
  etaBg: "Довършваме каталога и настройките за плащане.",
  countdownAt: "",
};

export function isComingSoonExemptPath(pathname: string): boolean {
  const p = pathname.toLowerCase();
  if (p === "/coming-soon") return true;
  if (p.startsWith("/admin")) return true;
  if (p.startsWith("/api")) return true;
  if (p === "/login" || p.startsWith("/login/")) return true;
  if (p === "/forgot-password" || p.startsWith("/forgot-password")) return true;
  if (p === "/reset-password" || p.startsWith("/reset-password")) return true;
  if (p === "/verify-email" || p.startsWith("/verify-email")) return true;
  if (p.startsWith("/_next")) return true;
  if (p === "/favicon.ico") return true;
  return false;
}

export async function getComingSoonConfig(): Promise<ComingSoonConfig> {
  try {
    const rows = await prisma.siteSetting.findMany({
      where: {
        key: {
          in: [
            "coming_soon_enabled",
            "coming_soon_title_en",
            "coming_soon_title_bg",
            "coming_soon_message_en",
            "coming_soon_message_bg",
            "coming_soon_eta_en",
            "coming_soon_eta_bg",
            "coming_soon_countdown_at",
          ],
        },
      },
    });
    const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    const flag = (map.coming_soon_enabled ?? "0").trim().toLowerCase();
    return {
      enabled: flag === "1" || flag === "true" || flag === "yes" || flag === "on",
      titleEn: map.coming_soon_title_en || DEFAULTS.titleEn,
      titleBg: map.coming_soon_title_bg || DEFAULTS.titleBg,
      messageEn: map.coming_soon_message_en || DEFAULTS.messageEn,
      messageBg: map.coming_soon_message_bg || DEFAULTS.messageBg,
      etaEn: map.coming_soon_eta_en || DEFAULTS.etaEn,
      etaBg: map.coming_soon_eta_bg || DEFAULTS.etaBg,
      countdownAt: (map.coming_soon_countdown_at || "").trim(),
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export async function isComingSoonEnabled(): Promise<boolean> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: "coming_soon_enabled" } });
    if (!row) return DEFAULTS.enabled;
    const flag = row.value.trim().toLowerCase();
    return flag === "1" || flag === "true" || flag === "yes" || flag === "on";
  } catch {
    return DEFAULTS.enabled;
  }
}
