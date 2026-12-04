import type {
  GitHubContributionDay,
  GitHubContributions,
  GitHubProfile,
  GitHubRepo,
} from "#shared/types/dashboard";

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  location: string | null;
  created_at: string;
}

interface GitHubRepoResponse {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

const CACHE_TTL = 15 * 60 * 1000;

function decodeHtmlEntities(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function parseContributions(html: string): GitHubContributions | null {
  const cells = new Map<string, { date: string; level: number }>();
  const cellRe = /<td\b([^>]*\bdata-date="[^"]+"[^>]*)>/g;

  for (const match of html.matchAll(cellRe)) {
    const attrs = match[1] ?? "";
    const date = attrs.match(/data-date="([^"]+)"/)?.[1];
    const id = attrs.match(/(?:^|\s)id="([^"]+)"/)?.[1];
    const level = attrs.match(/data-level="([^"]+)"/)?.[1];

    if (date && id && level) {
      cells.set(id, { date, level: Number(level) });
    }
  }

  if (!cells.size) return null;

  const counts = new Map<string, number>();
  const tipRe = /<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/g;

  for (const match of html.matchAll(tipRe)) {
    const attrs = match[1] ?? "";
    const id = attrs.match(/(?:^|\s)for="([^"]+)"/)?.[1];

    if (!id || !cells.has(id)) continue;

    const text = decodeHtmlEntities(
      (match[2] ?? "").replace(/<[^>]+>/g, " "),
    )
      .replace(/\s+/g, " ")
      .trim();
    const count = text.match(/([\d,]+)\s+contributions?/i)?.[1];

    counts.set(id, count ? Number(count.replace(/,/g, "")) : 0);
  }

  const days: GitHubContributionDay[] = [...cells.entries()]
    .map(([id, cell]) => ({
      date: cell.date,
      level: cell.level,
      count: counts.get(id) ?? 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (!days.length) return null;

  return {
    total: days.reduce((sum, day) => sum + day.count, 0),
    from: days[0]!.date,
    to: days[days.length - 1]!.date,
    days,
  };
}

async function fetchContributions(
  username: string,
): Promise<GitHubContributions | null> {
  try {
    const response = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          Accept: "text/html",
          "Accept-Language": "en",
          "User-Agent": "Mozilla/5.0 (compatible; portfolio-dashboard/1.0)",
        },
      },
    );

    if (!response.ok) {
      throw new Error(
        `GitHub contributions request failed with ${response.status}`,
      );
    }

    return parseContributions(await response.text());
  } catch (error) {
    console.error("[dashboard] failed to load GitHub contributions", error);
    return null;
  }
}

let cache: { expiresAt: number; value: GitHubProfile | null } | null = null;

export default defineEventHandler(async (event) => {
  setHeader(
    event,
    "Cache-Control",
    "public, max-age=900, stale-while-revalidate=3600",
  );

  if (cache && cache.expiresAt > Date.now()) return cache.value;

  const username = process.env.GITHUB_USERNAME || "faridraka";
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "farid-portfolio-dashboard",
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const [userResponse, reposResponse, contributions] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=8&type=owner`,
        { headers },
      ),
      fetchContributions(username),
    ]);

    if (!userResponse.ok) {
      throw new Error(`GitHub user request failed with ${userResponse.status}`);
    }

    const user = (await userResponse.json()) as GitHubUserResponse;
    const repos = reposResponse.ok
      ? ((await reposResponse.json()) as GitHubRepoResponse[])
      : [];

    const selectedRepos = repos
      .filter((repo) => !repo.fork && !repo.archived)
      .slice(0, 4);

    const value: GitHubProfile = {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      htmlUrl: user.html_url,
      location: user.location,
      createdAt: user.created_at,
      contributions,
      repos: (selectedRepos.length ? selectedRepos : repos.slice(0, 4)).map(
        (repo): GitHubRepo => ({
          name: repo.name,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          htmlUrl: repo.html_url,
          updatedAt: repo.updated_at,
        }),
      ),
    };

    cache = { expiresAt: Date.now() + CACHE_TTL, value };

    return value;
  } catch (error) {
    console.error("[dashboard] failed to load GitHub profile", error);
    cache = { expiresAt: Date.now() + 60_000, value: null };

    return null;
  }
});
