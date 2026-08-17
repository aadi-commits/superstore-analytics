const ChartSkeleton = ({ height = 300 }) => {
  return (
    <div className="animate-pulse rounded-lg bg-muted" style={{ height }} />
  );
};

const SectionError = ({ message, onRetry }) => {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center">
      <p className="text-sm text-muted-foreground">
        {message || "Unable to load this section."}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-3 text-sm font-medium underline underline-offset-4"
        >
          Retry
        </button>
      )}
    </div>
  );
};

export { ChartSkeleton, SectionError };
