import rawRows from "../data/superstore-analytics-data.json";

const parseDate = (value) => {
  const [month, day, year] = String(value).split("/").map(Number);
  if (!month || !day || !year) return null;
  return new Date(year, month - 1, day);
};

const rows = rawRows.map((row) => {
  const date = parseDate(row.order_date);
  return {
    ...row,
    year: date?.getFullYear() ?? null,
    month: date ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}` : null,
  };
});

const round = (value) => Number(Number(value || 0).toFixed(2));

const filterRows = ({ region = "", category = "", segment = "", startYear = "", endYear = "" } = {}) =>
  rows.filter((row) => {
    if (region && row.region !== region) return false;
    if (category && row.category !== category) return false;
    if (segment && row.segment !== segment) return false;
    if (startYear && row.year < Number(startYear)) return false;
    if (endYear && row.year > Number(endYear)) return false;
    return true;
  });

const aggregate = (filtered, keyFn) => {
  const grouped = new Map();
  for (const row of filtered) {
    const key = keyFn(row);
    const current = grouped.get(key) || { sales: 0, profit: 0 };
    current.sales += row.sales;
    current.profit += row.profit;
    grouped.set(key, current);
  }
  return grouped;
};

const summaryFromRows = (filtered) => {
  const totalSales = filtered.reduce((sum, row) => sum + row.sales, 0);
  const totalProfit = filtered.reduce((sum, row) => sum + row.profit, 0);
  return {
    total_sales: round(totalSales),
    total_profit: round(totalProfit),
    profit_margin: round(totalSales ? (totalProfit / totalSales) * 100 : 0),
  };
};

const salesTrendFromRows = (filtered) => {
  const grouped = aggregate(filtered, (row) => row.month);
  return [...grouped.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([period, value]) => ({
      period,
      sales: round(value.sales),
      profit: round(value.profit),
    }));
};

const performanceFromRows = (filtered, fieldLabel, field) => {
  const grouped = aggregate(filtered, (row) => row[field]);
  return [...grouped.entries()].map(([label, value]) => ({
    [fieldLabel]: label,
    sales: round(value.sales),
    profit: round(value.profit),
    profit_margin: round(value.sales ? (value.profit / value.sales) * 100 : 0),
  }));
};

const insightsFromRows = (filtered, filters = {}) => {
  if (!filtered.length) {
    return { insights: [], message: "No data available for the selected filters." };
  }

  const insights = [];

  if (!filters.region) {
    const regionData = [...aggregate(filtered, (row) => row.region).entries()];
    if (regionData.length) {
      const best = regionData.reduce((a, b) => (b[1].profit > a[1].profit ? b : a));
      insights.push({
        type: "region",
        title: "Top Region",
        message: `${best[0]} generated the highest profit of $${best[1].profit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`,
      });
    }
  }

  if (!filters.category) {
    const categoryData = [...aggregate(filtered, (row) => row.category).entries()];
    if (categoryData.length) {
      const best = categoryData.reduce((a, b) => (b[1].profit > a[1].profit ? b : a));
      insights.push({
        type: "category",
        title: "Top Category",
        message: `${best[0]} generated $${best[1].profit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} in profit.`,
      });
    }
    if (categoryData.length > 1) {
      const lowest = categoryData.reduce((a, b) => {
        const aMargin = a[1].sales ? (a[1].profit / a[1].sales) * 100 : 0;
        const bMargin = b[1].sales ? (b[1].profit / b[1].sales) * 100 : 0;
        return bMargin < aMargin ? b : a;
      });
      const margin = lowest[1].sales ? (lowest[1].profit / lowest[1].sales) * 100 : 0;
      insights.push({
        type: "margin",
        title: "Lowest Margin",
        message: `${lowest[0]} has the lowest profit margin at ${margin.toFixed(2)}%.`,
      });
    }
  }

  if (!filters.segment) {
    const segmentData = [...aggregate(filtered, (row) => row.segment).entries()];
    if (segmentData.length) {
      const best = segmentData.reduce((a, b) => (b[1].profit > a[1].profit ? b : a));
      insights.push({
        type: "segment",
        title: "Top Segment",
        message: `${best[0]} generated $${best[1].profit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} in profit.`,
      });
    }
  }

  const monthly = [...aggregate(filtered, (row) => row.month).entries()];
  if (monthly.length) {
    const bestMonth = monthly.reduce((a, b) => (b[1].sales > a[1].sales ? b : a));
    insights.push({
      type: "sales",
      title: "Best Sales Month",
      message: `${bestMonth[0]} recorded the highest sales of $${bestMonth[1].sales.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`,
    });
  }

  if (filters.category) {
    const totalSales = filtered.reduce((sum, row) => sum + row.sales, 0);
    const totalProfit = filtered.reduce((sum, row) => sum + row.profit, 0);
    const margin = totalSales ? (totalProfit / totalSales) * 100 : 0;
    insights.push({
      type: "profitability",
      title: "Profitability",
      message: `The selected data has a profit margin of ${margin.toFixed(2)}%.`,
    });
  }

  return { insights, message: null };
};

export const getLocalFilterOptions = () => ({
  regions: [...new Set(rows.map((row) => row.region))].sort(),
  categories: [...new Set(rows.map((row) => row.category))].sort(),
  segments: [...new Set(rows.map((row) => row.segment))].sort(),
  years: [...new Set(rows.map((row) => row.year))].filter(Boolean).sort((a, b) => a - b),
});

export const getLocalDashboard = (filters = {}) => {
  const filtered = filterRows(filters);
  return {
    summary: summaryFromRows(filtered),
    sales_trend: salesTrendFromRows(filtered),
    category_performance: performanceFromRows(filtered, "Category", "category"),
    region_performance: performanceFromRows(filtered, "Region", "region"),
    ...insightsFromRows(filtered, filters),
  };
};

export const DEFAULT_LOCAL_DASHBOARD = getLocalDashboard();
