/**
 * Money formatting — keeps prices in *cents* in state and only formats at the edge.
 */

export function formatPrice(cents, currency = "USD", locale = "en-US") {
  if (typeof cents !== "number" || Number.isNaN(cents)) return "—";
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return formatter.format(cents / 100);
}

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
