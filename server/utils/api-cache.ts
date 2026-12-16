import { createError } from "h3";

interface CacheRecord<T = unknown> {
  data: T;
  updatedAt: number;
}

const TTL_MS = 5 * 60 * 1000; // 5 minutes
const UPSTREAM_BASE = "https://api.sabilajati.com";
const UPSTREAM_TIMEOUT_MS = 4_500;

const memoryCache = new Map<string, CacheRecord>();

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.replace(/^\/+/, "").replace(/\/+$/, "");
  if (
    cleaned !== "products" &&
    !cleaned.startsWith("products/") &&
    !cleaned.startsWith("categories/") &&
    cleaned !== "projects" &&
    cleaned !== "blog"
  ) {
    throw createError({ statusCode: 400, statusMessage: "Invalid catalog path" });
  }
  return cleaned;
}

async function readStoredCache(key: string): Promise<CacheRecord | null> {
  const mem = memoryCache.get(key);
  if (mem) return mem;

  try {
    const storage = useStorage("cache");
    const stored = await storage.getItem<CacheRecord>(`sbjati:${key}`);
    if (stored && typeof stored === "object" && "data" in stored) {
      memoryCache.set(key, stored);
      return stored;
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

async function writeStoredCache(key: string, record: CacheRecord): Promise<void> {
  memoryCache.set(key, record);
  try {
    const storage = useStorage("cache");
    await storage.setItem(`sbjati:${key}`, record);
  } catch {
    // Ignore storage write errors
  }
}

async function deriveProductFromListCache(path: string): Promise<unknown | null> {
  const listRecord = await readStoredCache("products");
  const listData = listRecord?.data as { data?: Array<Record<string, unknown>> } | undefined;
  const items = Array.isArray(listData?.data) ? listData.data : [];
  if (!items.length) return null;

  if (path.startsWith("products/en/")) {
    const slug = path.slice("products/en/".length);
    return items.find((item) => item.slug_en === slug || item.slug === slug) || null;
  }

  if (path.startsWith("products/")) {
    const slug = path.slice("products/".length);
    return items.find((item) => item.slug === slug || item.slug_en === slug) || null;
  }

  return null;
}

export async function fetchCachedApi<T = unknown>(
  rawPath: string
): Promise<{ data: T; cacheStatus: "HIT" | "MISS" | "STALE" }> {
  const path = normalizePath(rawPath);
  const now = Date.now();

  const existing = await readStoredCache(path);
  if (existing && now - existing.updatedAt < TTL_MS) {
    return { data: existing.data as T, cacheStatus: "HIT" };
  }

  try {
    const fresh = await $fetch<T>(`${UPSTREAM_BASE}/${path}`, {
      timeout: UPSTREAM_TIMEOUT_MS,
    });
    await writeStoredCache(path, { data: fresh, updatedAt: now });
    return { data: fresh, cacheStatus: "MISS" };
  } catch (error) {
    if (existing) {
      return { data: existing.data as T, cacheStatus: "STALE" };
    }

    const derived = await deriveProductFromListCache(path);
    if (derived) {
      return { data: derived as T, cacheStatus: "STALE" };
    }

    throw error;
  }
}

export async function invalidateApiCache(prefix?: string): Promise<number> {
  let cleared = 0;
  for (const key of Array.from(memoryCache.keys())) {
    if (!prefix || key.startsWith(prefix)) {
      memoryCache.delete(key);
      cleared += 1;
    }
  }

  try {
    const storage = useStorage("cache");
    const keys = await storage.getKeys(`sbjati:${prefix || ""}`);
    await Promise.all(keys.map((key) => storage.removeItem(key)));
    cleared += keys.length;
  } catch {
    // Ignore storage errors
  }

  return cleared;
}
