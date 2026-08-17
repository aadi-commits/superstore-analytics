const localDefault = typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname)
  ? "http://localhost:8000/api"
  : "https://superstore-analytics-api.onrender.com/api";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || localDefault;

const buildQueryString = (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.region) params.append("region", filters.region);
  if (filters.category) params.append("category", filters.category);
  if (filters.segment) params.append("segment", filters.segment);
  if (filters.startYear) params.append("start_year", filters.startYear);
  if (filters.endYear) params.append("end_year", filters.endYear);

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const fetchJson = async (url, errorMessage, { timeoutMs = 8000, signal } = {}) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const forwardAbort = () => controller.abort();
  signal?.addEventListener("abort", forwardAbort, { once: true });

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`${errorMessage} (${response.status})`);
    }

    return await response.json();
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(`${errorMessage} (request timed out)`);
    }
    throw error instanceof Error ? error : new Error(errorMessage);
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", forwardAbort);
  }
};

export const getDashboardSummary = async (filters = {}, options = {}) =>
  fetchJson(`${API_BASE_URL}/dashboard/summary${buildQueryString(filters)}`, "Failed to fetch dashboard summary", options);

export const getDashboardOverview = async (filters = {}, options = {}) => {
  const query = buildQueryString(filters);
  const overviewUrl = `${API_BASE_URL}/dashboard/overview${query}`;

  try {
    return await fetchJson(overviewUrl, "Failed to fetch dashboard analytics", options);
  } catch (error) {
    // Backward-compatible fallback for an older Render deployment that does not
    // expose the optimized combined endpoint yet. This prevents a 404 from
    // breaking the dashboard while the service is being redeployed.
    if (!String(error?.message || "").includes("(404)")) throw error;

    const results = await Promise.all([
      getDashboardSummary(filters, options),
      fetchJson(`${API_BASE_URL}/dashboard/sales-trend${query}`, "Failed to fetch sales trend", options),
      fetchJson(`${API_BASE_URL}/dashboard/category-performance${query}`, "Failed to fetch category performance", options),
      fetchJson(`${API_BASE_URL}/dashboard/region-performance${query}`, "Failed to fetch region performance", options),
      fetchJson(`${API_BASE_URL}/dashboard/insights${query}`, "Failed to fetch insights", options),
    ]);

    const [summary, salesTrend, categoryPerformance, regionPerformance, insights] = results;
    return {
      summary,
      sales_trend: salesTrend,
      category_performance: categoryPerformance,
      region_performance: regionPerformance,
      insights,
    };
  }
};

export const getFilterOptions = async (options = {}) =>
  fetchJson(`${API_BASE_URL}/filters`, "Failed to fetch filter options", options);

export const wakeBackend = async () => {
  try {
    await fetchJson(`${API_BASE_URL}/health`, "Backend unavailable", { timeoutMs: 5000 });
    return true;
  } catch {
    return false;
  }
};

export { API_BASE_URL };
