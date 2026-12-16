"use client";

import { DisplayCurrency, getDisplayCurrencies } from "@/lib/currency";

/** Currency is locked to EUR — kept for callers that expect the hook. */
export function useCurrency() {
  const currency: DisplayCurrency = "EUR";
  const options = getDisplayCurrencies();
  function setCurrency(_next: DisplayCurrency) {
    /* no-op: EUR only */
  }
  return { currency, setCurrency, options };
}
