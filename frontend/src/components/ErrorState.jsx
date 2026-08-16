const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="mx-auto w-full max-w-2xl py-10">
      <div className="rounded-2xl border bg-card p-8 text-center shadow-sm">
        {/* Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl">
          ⚠️
        </div>

        {/* Title */}
        <h3 className="mt-5 text-lg font-semibold tracking-tight">
          Unable to load dashboard
        </h3>

        {/* Main error */}
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          {message || "Something went wrong while loading the dashboard data."}
        </p>

        {/* Free hosting information */}
        <div className="mx-auto mt-5 max-w-lg rounded-xl border bg-muted/40 p-4 text-left">
          <div className="flex gap-3">
            <span className="mt-0.5 text-base">💡</span>

            <div>
              <p className="text-sm font-medium">
                The backend may be waking up
              </p>

              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                This project uses a free hosting service. If the API has been
                inactive for a while, the backend may need a few moments to
                start again. Please try again in a few seconds.
              </p>
            </div>
          </div>
        </div>

        {/* Retry */}
        <button
          onClick={onRetry}
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90 active:scale-[0.98]"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorState;
