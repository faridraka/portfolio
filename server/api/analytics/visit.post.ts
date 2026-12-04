import { analyticsVisits } from "../../database/schema";

const IGNORED_PATH_RE = /^\/(dashboard|api|_nuxt|__nuxt|favicon|robots|sitemap)/;

export default defineEventHandler(async (event) => {
  const body = await readBody<{ path?: string; referrer?: string }>(event);
  const path = normalizePath(String(body?.path || "/"));

  if (IGNORED_PATH_RE.test(path)) return { tracked: false };

  const userAgent = getHeader(event, "user-agent") || "";

  if (/bot|crawler|spider|preview|headless/i.test(userAgent)) {
    return { tracked: false };
  }

  const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";
  const salt = process.env.ANALYTICS_SALT || "portfolio-analytics";

  let referrer: string | null = null;

  if (body?.referrer) {
    try {
      const url = new URL(body.referrer);
      const host = getHeader(event, "host")?.split(":")[0];

      if (url.hostname !== host && url.hostname !== "localhost") {
        referrer = url.hostname.slice(0, 512);
      }
    } catch {
      referrer = null;
    }
  }

  try {
    await useDatabase().insert(analyticsVisits).values({
      path,
      referrer,
      device: detectDevice(userAgent),
      browser: detectBrowser(userAgent),
      visitorHash: hashVisitor(ip, userAgent, salt),
    });

    return { tracked: true };
  } catch (error) {
    console.error("[analytics] failed to record visit", error);
    return { tracked: false };
  }
});
