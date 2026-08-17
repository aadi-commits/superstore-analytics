import { useCallback, useState } from "react";

import KpiCard from "@/components/KPICard";
import SalesTrendChart from "@/components/SalesTrendChart";
import CategoryPerformanceChart from "@/components/CategoryPerformanceChart";
import RegionPerformanceChart from "@/components/RegionPerformanceChart";
import FilterBar from "@/components/FilterBar";
import KeyInsights from "@/components/KeyInsights";
import EmptyState from "@/components/EmptyState";
import { getDashboardOverview } from "../services/api";

const LIVE_SYNC_ENABLED = import.meta.env.VITE_ENABLE_LIVE_SYNC === "true";
import {
  DEFAULT_LOCAL_DASHBOARD,
  getLocalDashboard,
  getLocalFilterOptions,
} from "../utils/localAnalytics";

const initialFilters = { region: "", category: "", segment: "", startYear: "", endYear: "" };
const localFilterOptions = getLocalFilterOptions();

const Overview = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [dashboard, setDashboard] = useState(DEFAULT_LOCAL_DASHBOARD);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const syncFromBackend = useCallback(async (nextFilters, localSnapshot) => {
    if (!LIVE_SYNC_ENABLED) return;
    setIsRefreshing(true);
    try {
      const live = await getDashboardOverview(nextFilters, { timeoutMs: 6000 });
      if (live?.summary) setDashboard(live);
    } catch {
      // Local analytics are authoritative fallback data. A sleeping/unavailable
      // Render instance must never blank the dashboard or disable filters.
      setDashboard(localSnapshot);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const handleFilterChange = (name, value) => {
    const nextFilters = { ...filters, [name]: value };
    const localSnapshot = getLocalDashboard(nextFilters);
    setFilters(nextFilters);
    setDashboard(localSnapshot);
    // Refresh from the backend in the background, never as a prerequisite for UI.
    syncFromBackend(nextFilters, localSnapshot);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    setDashboard(DEFAULT_LOCAL_DASHBOARD);
    syncFromBackend(initialFilters, DEFAULT_LOCAL_DASHBOARD);
  };

  const { summary, sales_trend, category_performance, region_performance, insights } = dashboard;

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto w-full max-w-7xl space-y-5 p-4 md:p-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Superstore Analytics</h1>
          <p className="text-muted-foreground">Business performance overview</p>
        </div>

        <FilterBar
          options={localFilterOptions}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        <div className="relative">
          {isRefreshing && (
            <div className="absolute -top-2 left-0 right-0 z-20 h-1 overflow-hidden rounded-full bg-muted">
              <div className="dashboard-loading-bar h-full w-1/3 rounded-full bg-primary" />
            </div>
          )}

          {!summary ? <EmptyState onReset={handleReset} /> : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <KpiCard title="Total Sales" value={`$${summary.total_sales.toLocaleString()}`} />
                <KpiCard title="Total Profit" value={`$${summary.total_profit.toLocaleString()}`} />
                <KpiCard title="Profit Margin" value={`${summary.profit_margin}%`} />
              </div>

              <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(420px,0.9fr)]">
                <div className="self-start"><SalesTrendChart data={sales_trend} /></div>
                <div className="self-start"><KeyInsights data={insights} /></div>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <CategoryPerformanceChart data={category_performance} />
                <RegionPerformanceChart data={region_performance} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Overview;
