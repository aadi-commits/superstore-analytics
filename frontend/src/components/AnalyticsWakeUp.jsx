const AnalyticsWakeUp = () => {
  return (
    <div className="mx-auto flex max-w-md items-center gap-4 rounded-xl border bg-card px-5 py-4 shadow-sm">
      {/* Status indicator */}
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
        <span className="absolute h-10 w-10 animate-ping rounded-full bg-primary/10" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-primary" />
      </div>

      {/* Message */}
      <div className="min-w-0">
        <p className="text-sm font-semibold tracking-tight">
          Starting analytics
        </p>

        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
          The analytics service is waking up. Your dashboard will be ready
          shortly.
        </p>
      </div>

      {/* Loading dots */}
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
      </div>
    </div>
  );
};

export default AnalyticsWakeUp;
