const Skeleton = ({ className = "" }) => {
  return <div className={`animate-pulse rounded-md bg-muted ${className}`} />;
};

const LoadingState = () => {
  return (
    <div className="space-y-5">
      {/* Loading indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-primary" />
          Loading dashboard
        </div>

        <Skeleton className="h-4 w-20" />
      </div>

      {/* KPI Skeletons */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <Skeleton className="mb-4 h-4 w-24" />
          <Skeleton className="h-8 w-36" />
          <Skeleton className="mt-3 h-3 w-20" />
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <Skeleton className="mb-4 h-4 w-24" />
          <Skeleton className="h-8 w-32" />
          <Skeleton className="mt-3 h-3 w-20" />
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <Skeleton className="mb-4 h-4 w-28" />
          <Skeleton className="h-8 w-24" />
          <Skeleton className="mt-3 h-3 w-20" />
        </div>
      </div>

      {/* Main Analytics Skeleton */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(420px,0.9fr)]">
        {/* Sales Chart */}
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <Skeleton className="h-5 w-32" />
              <Skeleton className="mt-2 h-3 w-48" />
            </div>

            <Skeleton className="h-8 w-20" />
          </div>

          <Skeleton className="h-[280px] w-full rounded-lg" />
        </div>

        {/* Insights */}
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="mt-2 h-3 w-40" />

          <div className="mt-6 space-y-4">
            <div className="rounded-lg border p-4">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="mt-3 h-3 w-full" />
              <Skeleton className="mt-2 h-3 w-3/4" />
            </div>

            <div className="rounded-lg border p-4">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="mt-3 h-3 w-full" />
              <Skeleton className="mt-2 h-3 w-2/3" />
            </div>

            <div className="rounded-lg border p-4">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="mt-3 h-3 w-full" />
              <Skeleton className="mt-2 h-3 w-3/4" />
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Analytics Skeleton */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="mt-2 h-3 w-48" />
          <Skeleton className="mt-6 h-[260px] w-full rounded-lg" />
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="mt-2 h-3 w-48" />
          <Skeleton className="mt-6 h-[260px] w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default LoadingState;
