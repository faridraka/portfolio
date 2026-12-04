import { createHash } from "node:crypto";

const MOBILE_RE = /Android.+Mobile|iPhone|iPod|Windows Phone|IEMobile|BlackBerry|Opera Mini/i;
const TABLET_RE = /iPad|Tablet|PlayBook|Silk|Android(?!.*Mobile)/i;

export function detectDevice(userAgent = "") {
  if (TABLET_RE.test(userAgent)) return "tablet";
  if (MOBILE_RE.test(userAgent)) return "mobile";
  return "desktop";
}

export function detectBrowser(userAgent = "") {
  if (/Edg\//.test(userAgent)) return "Edge";
  if (/OPR\/|Opera/.test(userAgent)) return "Opera";
  if (/Firefox\//.test(userAgent)) return "Firefox";
  if (/Chrome\/|CriOS\//.test(userAgent)) return "Chrome";
  if (/Safari\//.test(userAgent)) return "Safari";
  return "Other";
}

export function normalizePath(raw: string) {
  let path = (raw.split(/[?#]/)[0] || "/").trim();

  if (!path.startsWith("/")) path = `/${path}`;

  // Fold localized routes so /en/about, /id/about and /about share one row.
  path = path.replace(/^\/(en|id|ja)(?=\/|$)/, "") || "/";

  if (path.length > 1) path = path.replace(/\/+$/, "");

  return path.slice(0, 512);
}

export function hashVisitor(ip: string, userAgent: string, salt: string) {
  const day = new Date().toISOString().slice(0, 10);

  return createHash("sha256")
    .update(`${ip}|${userAgent}|${day}|${salt}`)
    .digest("hex");
}
