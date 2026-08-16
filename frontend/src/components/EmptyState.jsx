const EmptyState = ({ onReset }) => {
  return (
    <div className="state-card">
      <div className="state-icon">📊</div>

      <h3>No data available</h3>

      <p>No records match the selected filters. Try changing your filters.</p>

      <button className="reset-button" onClick={onReset}>
        Reset Filters
      </button>
    </div>
  );
};

export default EmptyState;
