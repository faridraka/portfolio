import { and, count, countDistinct, desc, gte, lt, sql } from "drizzle-orm";
import { analyticsVisits } from "../../database/schema";
import type {
  DailyPoint,
  DashboardSummary,
  DeviceSlice,
  RecentVisit,
  TopPage,
} from "#shared/types/dashboard";

const DAY_MS = 86_400_000;

function startOfUtcDay(date: Date) {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * DAY_MS);
}

function percentageChange(current: number, previous: number) {
  if (previous === 0) return null;

  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export default defineEventHandler(async (event) => {
  const requestedDays = Number(getQuery(event).days);
  const days = [7, 30, 90].includes(requestedDays) ? requestedDays : 30;
  const db = useDatabase();

  const todayStart = startOfUtcDay(new Date());
  const end = addDays(todayStart, 1);
  const start = addDays(todayStart, -(days - 1));
  const previousStart = addDays(start, -days);

  const currentWhere = and(
    gte(analyticsVisits.createdAt, start),
    lt(analyticsVisits.createdAt, end),
  );
  const previousWhere = and(
    gte(analyticsVisits.createdAt, previousStart),
    lt(analyticsVisits.createdAt, start),
  );

  try {
    const [
      [current],
      [previous],
      [today],
      dailyRows,
      deviceRows,
      topPageRows,
      recentRows,
    ] = await Promise.all([
      db
        .select({
          views: count(),
          visitors: countDistinct(analyticsVisits.visitorHash),
          pages: countDistinct(analyticsVisits.path),
        })
        .from(analyticsVisits)
        .where(currentWhere),
      db
        .select({
          views: count(),
          visitors: countDistinct(analyticsVisits.visitorHash),
        })
        .from(analyticsVisits)
        .where(previousWhere),
      db
        .select({ views: count() })
        .from(analyticsVisits)
        .where(
          and(
            gte(analyticsVisits.createdAt, todayStart),
            lt(analyticsVisits.createdAt, end),
          ),
        ),
      db
        .select({
          date: sql<string>`to_char(date_trunc('day', ${analyticsVisits.createdAt}), 'YYYY-MM-DD')`,
          views: count(),
          visitors: countDistinct(analyticsVisits.visitorHash),
        })
        .from(analyticsVisits)
        .where(currentWhere)
        .groupBy(sql`date_trunc('day', ${analyticsVisits.createdAt})`)
        .orderBy(sql`date_trunc('day', ${analyticsVisits.createdAt})`),
      db
        .select({
          device: analyticsVisits.device,
          views: count(),
        })
        .from(analyticsVisits)
        .where(currentWhere)
        .groupBy(analyticsVisits.device)
        .orderBy(desc(count())),
      db
        .select({
          path: analyticsVisits.path,
          views: count(),
          visitors: countDistinct(analyticsVisits.visitorHash),
        })
        .from(analyticsVisits)
        .where(currentWhere)
        .groupBy(analyticsVisits.path)
        .orderBy(desc(count()))
        .limit(6),
      db
        .select({
          id: analyticsVisits.id,
          path: analyticsVisits.path,
          device: analyticsVisits.device,
          referrer: analyticsVisits.referrer,
          createdAt: analyticsVisits.createdAt,
        })
        .from(analyticsVisits)
        .orderBy(desc(analyticsVisits.createdAt))
        .limit(8),
    ]);

    const currentTotals = current!;
    const previousTotals = previous!;
    const todayTotals = today!;

    const dailyByDate = new Map(dailyRows.map((row) => [row.date, row]));
    const daily: DailyPoint[] = Array.from({ length: days }, (_, index) => {
      const date = addDays(start, index).toISOString().slice(0, 10);
      const row = dailyByDate.get(date);

      return {
        date,
        views: row?.views ?? 0,
        visitors: row?.visitors ?? 0,
      };
    });

    const peak = daily.reduce<DailyPoint | null>(
      (best, point) => (!best || point.views > best.views ? point : best),
      null,
    );

    const devices: DeviceSlice[] = deviceRows.map((row) => ({
      device: row.device || "unknown",
      views: row.views,
    }));

    const topPages: TopPage[] = topPageRows.map((row) => ({
      path: row.path,
      views: row.views,
      visitors: row.visitors,
      share:
        currentTotals.views > 0
          ? (row.views / currentTotals.views) * 100
          : 0,
    }));

    const recent: RecentVisit[] = recentRows.map((row) => ({
      id: row.id,
      path: row.path,
      device: row.device,
      referrer: row.referrer,
      createdAt: row.createdAt.toISOString(),
    }));

    return {
      days,
      generatedAt: new Date().toISOString(),
      totals: {
        views: currentTotals.views,
        visitors: currentTotals.visitors,
        pages: currentTotals.pages,
        today: todayTotals.views,
        avgPerDay: Math.round((currentTotals.views / days) * 10) / 10,
        peak: peak && peak.views > 0 ? peak : null,
      },
      previous: previousTotals,
      change: {
        views: percentageChange(currentTotals.views, previousTotals.views),
        visitors: percentageChange(
          currentTotals.visitors,
          previousTotals.visitors,
        ),
      },
      daily,
      devices,
      topPages,
      recent,
    } satisfies DashboardSummary;
  } catch (error) {
    console.error("[dashboard] failed to load summary", error);

    throw createError({
      statusCode: 500,
      statusMessage: "Analytics database is unavailable",
    });
  }
});
