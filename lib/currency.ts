/** Display currencies. Rates are approximate (USD base) and only for orientation — invoices are in USD. */
export const CURRENCIES: Record<string, { rate: number; symbol: string; dp?: number }> = {
  USD: { rate: 1, symbol: "US$" },
  EUR: { rate: 0.92, symbol: "€" },
  GBP: { rate: 0.79, symbol: "£" },
  JPY: { rate: 150, symbol: "¥", dp: 0 },
  CNY: { rate: 7.2, symbol: "CN¥" },
  AED: { rate: 3.67, symbol: "AED " },
  KES: { rate: 129, symbol: "KSh ", dp: 0 },
  NGN: { rate: 1550, symbol: "₦", dp: 0 },
  TZS: { rate: 2600, symbol: "TSh ", dp: 0 },
  UGX: { rate: 3800, symbol: "USh ", dp: 0 },
  ZAR: { rate: 18.2, symbol: "R " },
  PKR: { rate: 280, symbol: "Rs ", dp: 0 },
  INR: { rate: 84, symbol: "₹", dp: 0 },
};
export function fmt(usd: number | null | undefined, cur = "USD"): string {
  if (usd == null) return "Ask for price";
  const c = CURRENCIES[cur] ?? CURRENCIES.USD;
  return c.symbol + Math.round(usd * c.rate).toLocaleString("en-US");
}
