function StatCard({ title, value, change }) {
  return (
    <div className="stat-card">
      <p>{title}</p>
      <h2>{value}</h2>
      <span>{change}</span>
    </div>
  );
}

export default StatCard;
//Why are we using props?
//Because we can reuse this component for different statistics.