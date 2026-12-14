import { getRouterParam, setHeader, createError } from "h3";
import { fetchCachedApi } from "../../utils/api-cache";

export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, "path");
  if (!path) {
    throw createError({ statusCode: 400, statusMessage: "Missing catalog path" });
  }

  const { data, cacheStatus } = await fetchCachedApi(path);

  setHeader(event, "X-Catalog-Cache", cacheStatus);
  setHeader(event, "Cache-Control", "public, max-age=300, s-maxage=900, stale-while-revalidate=86400");

  return data;
});
