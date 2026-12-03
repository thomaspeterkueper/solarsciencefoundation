/**
 * KUEPER - Solar Science Foundation (SSF)
 * Path: lib/api/kg.ts
 * Name: Knowledge Graph API adapter
 * Version: 0.2.0
 * Created: 2026-07-08
 */

const KG_RAW_BASE = 'https://raw.githubusercontent.com/thomaspeterkueper/kueper-knowledge-graph/main';
const KG_CONTENTS_BASE = 'https://api.github.com/repos/thomaspeterkueper/kueper-knowledge-graph/contents';

type KgFetchResult<T> = {
  data: T | null;
  sourceUrl: string;
  sourceType: 'kg-live-api' | 'github-raw' | 'none';
  loaded: boolean;
  error?: string;
};

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, '');
}

function normalisePath(path: string) {
  return path.startsWith('/') ? path : `/${path}`;
}

export function kgLiveApiBaseUrl() {
  return process.env.KUEPER_KG_API_URL?.trim() || null;
}

export function kgRawExportUrl(exportPath: string) {
  return `${KG_RAW_BASE}${normalisePath(exportPath)}`;
}

/**
 * Das KG-Repository ist privat. raw.githubusercontent.com liefert ohne
 * Zugangsdaten deshalb 404. Ist KUEPER_KG_GITHUB_TOKEN gesetzt (fein
 * granuliertes Token, nur Lesezugriff "Contents" auf kueper-knowledge-graph),
 * wird der Export stattdessen über die GitHub-Contents-API abgerufen.
 */
export function kgGithubToken() {
  return process.env.KUEPER_KG_GITHUB_TOKEN?.trim() || null;
}

export function kgContentsUrl(exportPath: string) {
  return `${KG_CONTENTS_BASE}${normalisePath(exportPath)}?ref=main`;
}

function candidateLiveUrls(exportPath: string) {
  const base = kgLiveApiBaseUrl();
  if (!base) return [];

  const cleanBase = trimTrailingSlash(base);
  const path = normalisePath(exportPath);
  const filename = path.split('/').pop() ?? path.replace(/^\//, '');

  return [
    `${cleanBase}/api/exports/${filename}`,
    `${cleanBase}/exports/${filename}`,
    `${cleanBase}${path}`,
  ];
}

async function fetchJson<T>(
  sourceUrl: string,
  headers: Record<string, string> = { accept: 'application/json' }
): Promise<{ data: T | null; error?: string }> {
  try {
    const init: RequestInit & { next?: { revalidate?: number } } = {
      next: { revalidate: 300 },
      headers
    };
    const response = await fetch(sourceUrl, init);

    if (!response.ok) {
      return { data: null, error: `HTTP ${response.status}` };
    }

    return { data: (await response.json()) as T };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Unknown fetch error'
    };
  }
}

/**
 * Fetch a canonical KG export.
 *
 * Export files on the KG default branch are the versioned Source of Truth for
 * SSF's KXF consumers. A configured live API can lag behind that branch while
 * still returning HTTP 200. Therefore raw/main is preferred for exports and
 * the live API is retained as an availability fallback only.
 *
 * Entity resolution remains live-API-first in resolveKgId().
 */
export async function fetchKgExport<T>(exportPath: string): Promise<KgFetchResult<T>> {
  const errors: string[] = [];
  const token = kgGithubToken();
  const rawUrl = token ? kgContentsUrl(exportPath) : kgRawExportUrl(exportPath);
  const raw = await fetchJson<T>(
    rawUrl,
    token
      ? { accept: 'application/vnd.github.raw+json', authorization: `Bearer ${token}`, 'x-github-api-version': '2022-11-28' }
      : undefined
  );

  if (raw.data) {
    return {
      data: raw.data,
      sourceUrl: rawUrl,
      sourceType: 'github-raw',
      loaded: true
    };
  }

  errors.push(`${rawUrl}: ${raw.error ?? 'no data'}`);

  for (const sourceUrl of candidateLiveUrls(exportPath)) {
    const result = await fetchJson<T>(sourceUrl);
    if (result.data) {
      return {
        data: result.data,
        sourceUrl,
        sourceType: 'kg-live-api',
        loaded: true,
        error: errors.join(' | ')
      };
    }
    errors.push(`${sourceUrl}: ${result.error ?? 'no data'}`);
  }

  return {
    data: null,
    sourceUrl: rawUrl,
    sourceType: 'none',
    loaded: false,
    error: errors.join(' | ')
  };
}

export async function resolveKgId<T>(id: string): Promise<KgFetchResult<T>> {
  const base = kgLiveApiBaseUrl();
  if (!base) {
    return {
      data: null,
      sourceUrl: '',
      sourceType: 'none',
      loaded: false,
      error: 'KUEPER_KG_API_URL is not configured'
    };
  }

  const cleanBase = trimTrailingSlash(base);
  const encodedId = encodeURIComponent(id);
  const candidates = [
    `${cleanBase}/api/resolve/${encodedId}`,
    `${cleanBase}/resolve/${encodedId}`,
    `${cleanBase}/api/entities/${encodedId}`,
  ];
  const errors: string[] = [];

  for (const sourceUrl of candidates) {
    const result = await fetchJson<T>(sourceUrl);
    if (result.data) {
      return { data: result.data, sourceUrl, sourceType: 'kg-live-api', loaded: true };
    }
    errors.push(`${sourceUrl}: ${result.error ?? 'no data'}`);
  }

  return {
    data: null,
    sourceUrl: candidates[0],
    sourceType: 'none',
    loaded: false,
    error: errors.join(' | ')
  };
}
