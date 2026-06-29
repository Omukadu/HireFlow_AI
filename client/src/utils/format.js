export function clsx(...args) {
  return args.flat().filter(Boolean).join(" ");
}

export function formatCurrency(n, currency = "USD") {
  if (n == null) return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
}

export function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function timeAgo(d) {
  if (!d) return "";
  const sec = Math.floor((Date.now() - new Date(d).getTime()) / 1000);
  const u = [["y", 31536000], ["mo", 2592000], ["d", 86400], ["h", 3600], ["m", 60]];
  for (const [k, s] of u) if (sec >= s) return `${Math.floor(sec / s)}${k} ago`;
  return "just now";
}

export const STAGE_COLORS = {
  applied: "badge-slate",
  screening: "badge-blue",
  interview: "badge-amber",
  offer: "badge-amber",
  hired: "badge-green",
  rejected: "badge-red",
};
