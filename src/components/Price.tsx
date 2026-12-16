"use client";

import { formatMoney } from "@/lib/currency";

type Props = {
  /** Amount in EUR */
  amount: number;
  className?: string;
  /** @deprecated unused — EUR only */
  showEurHint?: boolean;
  /** @deprecated unused — EUR only */
  showBgnHint?: boolean;
  /** @deprecated unused — EUR only */
  force?: "EUR";
};

/** Client price display — EUR only */
export function Price({ amount, className }: Props) {
  return <span className={className}>{formatMoney(amount, "EUR")}</span>;
}
