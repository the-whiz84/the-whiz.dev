import { profile } from '../data/site';
import type { Locale } from '../i18n/locales';

export interface RepoItem {
  name: string;
  url: string;
  language: string;
  pushedAt: string;
}

export interface ActivityWeek {
  start: string;
  end: string;
  score: number;
  maxScore: number;
}

export interface GitHubSnapshot {
  username: string;
  profileUrl: string;
  publicReposCount: number | null;
  recentRepos: RepoItem[];
  yearlyContributions: number | null;
  weeks: ActivityWeek[];
}

const GITHUB_USERNAME_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

// Snapshots hold raw dates; labels are formatted at render time so one
// fetch can serve every locale.
const DATE_INTL_LOCALE: Record<Locale, string> = { en: 'en-US', ro: 'ro-RO', de: 'de-DE' };

interface DateFormatters {
  shortDate: Intl.DateTimeFormat;
  month: Intl.DateTimeFormat;
  monthYear: Intl.DateTimeFormat;
}

const dateFormatterCache = new Map<Locale, DateFormatters>();

function dateFormatters(locale: Locale): DateFormatters {
  let cached = dateFormatterCache.get(locale);
  if (!cached) {
    const intl = DATE_INTL_LOCALE[locale];
    cached = {
      shortDate: new Intl.DateTimeFormat(intl, { month: 'short', day: 'numeric', timeZone: 'UTC' }),
      month: new Intl.DateTimeFormat(intl, { month: 'short', timeZone: 'UTC' }),
      monthYear: new Intl.DateTimeFormat(intl, { month: 'short', year: 'numeric', timeZone: 'UTC' }),
    };
    dateFormatterCache.set(locale, cached);
  }
  return cached;
}

function utcDay(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00Z`);
}

function sanitizeGitHubUsername(username: string): string {
  return GITHUB_USERNAME_RE.test(username) ? username : profile.githubUsername;
}

function parseSafeGitHubUrl(rawUrl: unknown, fallbackUrl: string): string {
  if (typeof rawUrl !== 'string') return fallbackUrl;
  try {
    const url = new URL(rawUrl);
    if (url.protocol === 'https:' && url.hostname === 'github.com') {
      return url.toString();
    }
  } catch {
    // Fall back to constructed GitHub URL
  }
  return fallbackUrl;
}

/** Short push date (`Nov 23`, `23. Nov.`), or null for an unparseable timestamp. */
export function formatPushedDate(iso: string, locale: Locale): string | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return dateFormatters(locale).shortDate.format(d);
}

export function formatWeekRange(week: ActivityWeek, locale: Locale): string {
  const { shortDate } = dateFormatters(locale);
  return `${shortDate.format(utcDay(week.start))} – ${shortDate.format(utcDay(week.end))}`;
}

function buildWeeksFromScores(
  scores: { start: string; end: string; score: number }[],
): ActivityWeek[] {
  const maxScore = Math.max(1, ...scores.map((w) => w.score));

  return scores.map((w) => ({
    start: w.start,
    end: w.end,
    score: w.score,
    maxScore,
  }));
}

export function computeMonthTicks(weeks: ActivityWeek[], locale: Locale): string[] {
  const { month } = dateFormatters(locale);
  const indices = [1, 9, 17, 26, 35, 43, weeks.length - 1];
  const labels: string[] = [];
  for (const idx of indices) {
    const w = weeks[Math.min(idx, weeks.length - 1)];
    if (w) {
      // Romanian abbreviations end in a period ("nov."); ticks read cleaner without it.
      labels.push(month.format(utcDay(w.end)).replace(/\.$/, '').toUpperCase());
    }
  }
  return labels;
}

/** `Nov 2025 – Nov 2026`, or null when there are no weeks. */
export function computeDateRangeLabel(weeks: ActivityWeek[], locale: Locale): string | null {
  const firstWeek = weeks[0];
  const lastWeek = weeks[weeks.length - 1];
  if (!firstWeek || !lastWeek) return null;
  const { monthYear } = dateFormatters(locale);
  return `${monthYear.format(utcDay(firstWeek.start))} – ${monthYear.format(utcDay(lastWeek.end))}`;
}

interface ParsedGitHubRepo {
  name: string;
  htmlUrl: unknown;
  language: string | null;
  pushedAt: string;
}

function parseGitHubRepo(value: unknown): ParsedGitHubRepo | null {
  if (!value || typeof value !== 'object') return null;
  const record = value as Record<string, unknown>;
  if (
    typeof record.name !== 'string' ||
    record.name.length === 0 ||
    typeof record.pushed_at !== 'string'
  ) {
    return null;
  }
  const language =
    typeof record.language === 'string' && record.language.length > 0
      ? record.language
      : null;
  return {
    name: record.name,
    htmlUrl: record.html_url,
    language,
    pushedAt: record.pushed_at,
  };
}

function parseContributionsHtml(html: string): {
  total: number | null;
  weeks: ActivityWeek[] | null;
} {
  const totalMatch = html.match(
    /([0-9,]+)\s+contributions?\s+in\s+the\s+last\s+year/i,
  );
  const totalRaw = totalMatch?.[1];
  const parsedTotal = totalRaw
    ? Number.parseInt(totalRaw.replaceAll(',', ''), 10)
    : null;
  const total =
    parsedTotal !== null && Number.isFinite(parsedTotal) ? parsedTotal : null;

  const dayMap = new Map<string, number>();
  const re1 = /data-date="(\d{4}-\d{2}-\d{2})"[^>\r\n]{0,200}data-level="(\d)"/g;
  const re2 = /data-level="(\d)"[^>\r\n]{0,200}data-date="(\d{4}-\d{2}-\d{2})"/g;

  for (const m of html.matchAll(re1)) {
    const date = m[1];
    const level = m[2];
    if (date && level) {
      dayMap.set(date, Number.parseInt(level, 10));
    }
  }
  if (dayMap.size === 0) {
    for (const m of html.matchAll(re2)) {
      const level = m[1];
      const date = m[2];
      if (date && level) {
        dayMap.set(date, Number.parseInt(level, 10));
      }
    }
  }

  if (dayMap.size < 364) {
    return { total, weeks: null };
  }

  const sortedDays = Array.from(dayMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-364);

  const buckets: { start: string; end: string; score: number }[] = [];
  for (let i = 0; i < sortedDays.length; i += 7) {
    const chunk = sortedDays.slice(i, i + 7);
    const first = chunk[0];
    const last = chunk[chunk.length - 1];
    if (!first || !last) continue;
    const score = chunk.reduce((sum, [, lvl]) => sum + lvl, 0);
    buckets.push({
      start: first[0],
      end: last[0],
      score,
    });
  }

  if (buckets.length === 0) {
    return { total, weeks: null };
  }

  return {
    total,
    weeks: buildWeeksFromScores(buckets.slice(-52)),
  };
}

export async function fetchGitHubSnapshot(
  username: string = profile.githubUsername,
): Promise<GitHubSnapshot> {
  const safeUsername = sanitizeGitHubUsername(username);
  const encodedUsername = encodeURIComponent(safeUsername);
  const profileUrl = `https://github.com/${encodedUsername}`;

  const envToken: unknown =
    import.meta.env.GITHUB_TOKEN ??
    (typeof process !== 'undefined' ? process.env.GITHUB_TOKEN : undefined);
  const token =
    typeof envToken === 'string' && envToken.length > 0 ? envToken : undefined;

  const apiHeaders: Record<string, string> = {
    'User-Agent': 'the-whiz.dev',
    Accept: 'application/vnd.github+json',
  };
  if (token) {
    apiHeaders.Authorization = `Bearer ${token}`;
  }

  const [userRes, reposRes, contribRes] = await Promise.allSettled([
    fetch(`https://api.github.com/users/${encodedUsername}`, {
      headers: apiHeaders,
      signal: AbortSignal.timeout(4000),
    }),
    fetch(
      `https://api.github.com/users/${encodedUsername}/repos?sort=pushed&per_page=20`,
      {
        headers: apiHeaders,
        signal: AbortSignal.timeout(4000),
      },
    ),
    fetch(`https://github.com/users/${encodedUsername}/contributions`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; the-whiz.dev)',
      },
      signal: AbortSignal.timeout(4000),
    }),
  ]);

  let publicReposCount: number | null = null;
  if (userRes.status === 'fulfilled' && userRes.value.ok) {
    try {
      const userData: unknown = await userRes.value.json();
      if (
        userData &&
        typeof userData === 'object' &&
        typeof (userData as Record<string, unknown>).public_repos === 'number'
      ) {
        publicReposCount = (userData as Record<string, unknown>)
          .public_repos as number;
      }
    } catch {
      // Leave this metric unavailable.
    }
  }

  let recentRepos: RepoItem[] = [];
  if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
    try {
      const rawRepos: unknown = await reposRes.value.json();
      if (Array.isArray(rawRepos)) {
        const parsedRepos: ParsedGitHubRepo[] = [];
        for (const item of rawRepos) {
          const parsed = parseGitHubRepo(item);
          if (parsed) {
            parsedRepos.push(parsed);
          }
        }

        recentRepos = parsedRepos
          .filter((r) => r.name.toLowerCase() !== safeUsername.toLowerCase())
          .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
          .slice(0, 3)
          .map<RepoItem>((r) => {
            const lang = r.language ?? 'Code';
            const fallbackRepoUrl = `${profileUrl}/${encodeURIComponent(r.name)}`;
            return {
              name: r.name,
              url: parseSafeGitHubUrl(r.htmlUrl, fallbackRepoUrl),
              language: lang,
              pushedAt: r.pushedAt,
            };
          });
      }
    } catch {
      // Leave this metric unavailable.
    }
  }

  let yearlyContributions: number | null = null;
  let weeks: ActivityWeek[] = [];
  if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
    try {
      const parsed = parseContributionsHtml(await contribRes.value.text());
      yearlyContributions = parsed.total;
      weeks = parsed.weeks ?? [];
    } catch {
      // A failed contribution request shouldn't hide the repository data.
    }
  }

  return { username: safeUsername, profileUrl, publicReposCount, recentRepos, yearlyContributions, weeks };
}
