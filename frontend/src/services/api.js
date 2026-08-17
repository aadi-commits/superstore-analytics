const API_BASE_URL = "https://superstore-analytics-api.onrender.com/api";
// const API_BASE_URL = "http://localhost:8000/api";

const buildQueryString = (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.region) {
    params.append("region", filters.region);
  }

  if (filters.category) {
    params.append("category", filters.category);
  }

  if (filters.segment) {
    params.append("segment", filters.segment);
  }

  if (filters.startYear) {
    params.append("start_year", filters.startYear);
  }

  if (filters.endYear) {
    params.append("end_year", filters.endYear);
  }

  const queryString = params.toString();

  return queryString ? `?${queryString}` : "";
};

export const getDashboardSummary = async (filters = {}) => {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/summary${buildQueryString(filters)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard summary");
  }

  return response.json();
};

export const getSalesTrend = async (filters = {}) => {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/sales-trend${buildQueryString(filters)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch sales trend");
  }

  return response.json();
};

export const getCategoryPerformance = async (filters = {}) => {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/category-performance${buildQueryString(filters)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category performance");
  }

  return response.json();
};

export const getRegionPerformance = async (filters = {}) => {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/region-performance${buildQueryString(filters)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch region performance");
  }

  return response.json();
};

export const getFilterOptions = async () => {
  const response = await fetch(`${API_BASE_URL}/filters`);

  if (!response.ok) {
    throw new Error("Failed to fetch filter options");
  }

  return response.json();
};

export const getInsights = async (filters = {}) => {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/insights${buildQueryString(filters)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard insights");
  }

  return response.json();
};
