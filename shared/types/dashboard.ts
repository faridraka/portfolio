export interface DailyPoint {
  date: string;
  views: number;
  visitors: number;
}

export interface DeviceSlice {
  device: string;
  views: number;
}

export interface TopPage {
  path: string;
  views: number;
  visitors: number;
  share: number;
}

export interface RecentVisit {
  id: number;
  path: string;
  device: string;
  referrer: string | null;
  createdAt: string;
}

export interface DashboardSummary {
  days: number;
  generatedAt: string;
  totals: {
    views: number;
    visitors: number;
    pages: number;
    today: number;
    avgPerDay: number;
    peak: DailyPoint | null;
  };
  previous: {
    views: number;
    visitors: number;
  };
  change: {
    views: number | null;
    visitors: number | null;
  };
  daily: DailyPoint[];
  devices: DeviceSlice[];
  topPages: TopPage[];
  recent: RecentVisit[];
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  htmlUrl: string;
  updatedAt: string;
}

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface GitHubContributions {
  total: number;
  from: string;
  to: string;
  days: GitHubContributionDay[];
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  htmlUrl: string;
  location: string | null;
  createdAt: string;
  repos: GitHubRepo[];
  contributions: GitHubContributions | null;
}
