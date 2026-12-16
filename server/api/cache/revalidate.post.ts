import { createError, getHeader, readBody } from "h3";
import { invalidateApiCache } from "../../utils/api-cache";

const DEFAULT_REVALIDATE_PATHS = [
  "/products",
  "/id/products",
  "/projects",
  "/id/projects",
];

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const expectedToken = config.revalidateToken;

  if (!expectedToken) {
    throw createError({
      statusCode: 503,
      statusMessage: "Revalidate token is not configured",
    });
  }

  const authHeader = getHeader(event, "authorization") || "";
  const bearerToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const headerToken = getHeader(event, "x-revalidate-token") || "";
  const providedToken = bearerToken || headerToken;

  if (!providedToken || providedToken !== expectedToken) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const body = await readBody<{ prefix?: string; paths?: string[] }>(event).catch(
    (): { prefix?: string; paths?: string[] } => ({})
  );

  const cleared = await invalidateApiCache(body?.prefix);
  const revalidatedPaths: string[] = [];

  if (config.isrBypassToken) {
    const host = getHeader(event, "x-forwarded-host") || getHeader(event, "host");
    const proto = getHeader(event, "x-forwarded-proto") || "https";
    const baseUrl = host ? `${proto}://${host}` : "https://sabilajati.com";
    const paths = Array.isArray(body?.paths) && body.paths.length > 0
      ? body.paths.filter((p) => typeof p === "string" && p.startsWith("/"))
      : DEFAULT_REVALIDATE_PATHS;

    await Promise.allSettled(
      paths.map(async (path) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 3500);
        try {
          await fetch(`${baseUrl}${path}`, {
            method: "HEAD",
            headers: {
              "x-prerender-revalidate": config.isrBypassToken,
            },
            signal: controller.signal,
          });
          revalidatedPaths.push(path);
        } finally {
          clearTimeout(timer);
        }
      })
    );
  }

  return {
    success: true,
    cleared,
    revalidatedPaths,
  };
});
