/**
 * Store currency: EUR only.
 */

export type StoreCurrency = "EUR";
export type DisplayCurrency = "EUR";

export const STORE_CURRENCY: StoreCurrency = "EUR";
export const CURRENCY_COOKIE = "evtinko_display_currency";

export function getDisplayCurrencies(): {
  code: DisplayCurrency;
  label: string;
  short: string;
}[] {
  return [{ code: "EUR", label: "Euro", short: "EUR" }];
}

export function isDisplayCurrency(value: string | null | undefined): value is DisplayCurrency {
  return value === "EUR";
}

export function resolveDisplayCurrency(_raw?: string | null): DisplayCurrency {
  return "EUR";
}

export function convertFromEur(amountEur: number, _to: DisplayCurrency = "EUR"): number {
  return amountEur;
}

export function formatMoney(amount: number, currency: DisplayCurrency | StoreCurrency = "EUR", locale = "bg-BG") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatStorePrice(amountEur: number, _display: DisplayCurrency = "EUR") {
  return formatMoney(amountEur, "EUR");
}
