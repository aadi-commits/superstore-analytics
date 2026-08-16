const LoadingState = () => {
  return (
    <div className="state-card">
      <div className="loading-spinner"></div>

      <h3>Updating dashboard...</h3>

      <p>Fetching the latest analytics for your selected filters.</p>
    </div>
  );
};

export default LoadingState;
