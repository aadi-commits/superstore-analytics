const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="state-card">
      <div className="state-icon">⚠️</div>

      <h3>Unable to load dashboard</h3>

      <p>{message || "Something went wrong while loading the data."}</p>

      <button className="reset-button" onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
};

export default ErrorState;
