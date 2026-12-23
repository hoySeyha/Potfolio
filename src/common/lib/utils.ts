import { clsx, type ClassValue } from "clsx";

/** Join class names, dropping falsy values. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
  locale = "en-US",
) {
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}

export function formatCurrency(amount: number, currency = "USD", locale = "en-US") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount);
}
