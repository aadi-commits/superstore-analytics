import { useCallback, useEffect, useState } from "react";

import KpiCard from "@/components/KPICard";
import SalesTrendChart from "@/components/SalesTrendChart";
import CategoryPerformanceChart from "@/components/CategoryPerformanceChart";
import RegionPerformanceChart from "@/components/RegionPerformanceChart";
import FilterBar from "@/components/FilterBar";
import KeyInsights from "@/components/KeyInsights";
import LoadingState from "@/components/LoadingState";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";

import {
  getDashboardSummary,
  getSalesTrend,
  getCategoryPerformance,
  getRegionPerformance,
  getFilterOptions,
  getInsights,
} from "../services/api";

const initialFilters = {
  region: "",
  category: "",
  segment: "",
  startYear: "",
  endYear: "",
};

const Overview = () => {
  const [summary, setSummary] = useState(null);
  const [salesTrend, setSalesTrend] = useState([]);
  const [categoryPerformance, setCategoryPerformance] = useState([]);
  const [regionPerformance, setRegionPerformance] = useState([]);
  const [insights, setInsights] = useState([]);

  const [filterOptions, setFilterOptions] = useState({
    regions: [],
    categories: [],
    segments: [],
    years: [],
  });

  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ----------------------------------------
  // Load filter options
  // ----------------------------------------

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const options = await getFilterOptions();
        setFilterOptions(options);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchFilterOptions();
  }, []);

  // ----------------------------------------
  // Load dashboard data
  // ----------------------------------------

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [summaryData, trendData, categoryData, regionData, insightsData] =
        await Promise.all([
          getDashboardSummary(filters),
          getSalesTrend(filters),
          getCategoryPerformance(filters),
          getRegionPerformance(filters),
          getInsights(filters),
        ]);

      setSummary(summaryData);
      setSalesTrend(trendData);
      setCategoryPerformance(categoryData);
      setRegionPerformance(regionData);
      setInsights(insightsData.insights);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // ----------------------------------------
  // Reload whenever filters change
  // ----------------------------------------

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // ----------------------------------------
  // Filter handlers
  // ----------------------------------------

  const handleFilterChange = (name, value) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFilters(initialFilters);
  };

  // ----------------------------------------
  // Render
  // ----------------------------------------

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto w-full max-w-7xl space-y-5 p-4 md:p-6">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Superstore Analytics
          </h1>

          <p className="text-muted-foreground">Business performance overview</p>
        </div>

        {/* Filters */}
        <FilterBar
          options={filterOptions}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        {/* Loading / Error / Empty / Dashboard */}
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchDashboardData} />
        ) : !summary || salesTrend.length === 0 ? (
          <EmptyState onReset={handleReset} />
        ) : (
          <>
            {/* ----------------------------------------
                KPI Cards
            ---------------------------------------- */}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <KpiCard
                title="Total Sales"
                value={`$${summary.total_sales.toLocaleString()}`}
              />

              <KpiCard
                title="Total Profit"
                value={`$${summary.total_profit.toLocaleString()}`}
              />

              <KpiCard
                title="Profit Margin"
                value={`${summary.profit_margin}%`}
              />
            </div>

            {/* ----------------------------------------
                Primary Analytics
            ---------------------------------------- */}

            <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(420px,0.9fr)]">
              <div className="self-start">
                <SalesTrendChart data={salesTrend} />
              </div>

              <div className="self-start">
                <KeyInsights data={insights} />
              </div>
            </div>

            {/* ----------------------------------------
                Secondary Analytics
            ---------------------------------------- */}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <CategoryPerformanceChart data={categoryPerformance} />

              <RegionPerformanceChart data={regionPerformance} />
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Overview;
