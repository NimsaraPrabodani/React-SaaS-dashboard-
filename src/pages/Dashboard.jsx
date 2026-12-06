import StatCard from "../components/StatCard.jsx";
import AnalyticsChart from "../components/AnalyticsChart.jsx";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="welcome">
        <h1>Welcome back!</h1>
        <p>Here is what's happening with your business.</p>
      </div>

      <div className="stats-grid">

        <StatCard
          title="Total Revenue"
          value="$24,500"
          change="+12.5%"
        />

        <StatCard
          title="Total Users"
          value="2,450"
          change="+8.2%"
        />

        <StatCard
          title="Orders"
          value="1,250"
          change="+15.3%"
        />

        <StatCard
          title="Conversion Rate"
          value="4.8%"
          change="+2.4%"
        />

      </div>

      <div className="analytics-section">
        <AnalyticsChart />
      </div>

    </div>
  );
}

export default Dashboard;
