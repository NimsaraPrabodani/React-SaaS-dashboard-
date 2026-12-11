
import { useState } from "react";
import {
  CalendarDays,
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import StatCard from "../components/StatCard.jsx";
import AnalyticsChart from "../components/AnalyticsChart.jsx";

function Dashboard() {
  const [dateRange, setDateRange] = useState("Last 7 Days");

  const activities = [
    {
      id: 1,
      title: "New user registered",
      description: "Sarah Wilson created an account.",
      time: "5 minutes ago",
      type: "user",
    },
    {
      id: 2,
      title: "New order received",
      description: "Order #ORD-1025 was placed.",
      time: "20 minutes ago",
      type: "order",
    },
    {
      id: 3,
      title: "Payment completed",
      description: "Payment of $250 was successful.",
      time: "1 hour ago",
      type: "success",
    },
    {
      id: 4,
      title: "Payment failed",
      description: "Order #ORD-1021 payment failed.",
      time: "3 hours ago",
      type: "warning",
    },
  ];

  return (
    <div className="dashboard">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="welcome">
          <h1>Welcome back!</h1>
          <p>
            Here's what's happening with your business today.
          </p>
        </div>

        <div className="date-filter">
          <CalendarDays size={18} />

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* Statistics */}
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

      {/* Analytics */}
      <div className="analytics-section">

        <div className="section-header">
          <div>
            <h2>Revenue Analytics</h2>
            <p>Monitor your business performance.</p>
          </div>

          <span className="analytics-period">
            {dateRange}
          </span>
        </div>

        <AnalyticsChart />

      </div>

      {/* Recent Activity */}
      <div className="activity-section">

        <div className="section-header">
          <div>
            <h2>Recent Activity</h2>
            <p>Latest updates from your business.</p>
          </div>

          <button className="view-all-btn">
            View All
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="activity-card">

          {activities.map((activity) => (  /*Uses map() to display activity records dynamically. */
            <div className="activity-item" key={activity.id}> 

              <div className={`activity-icon ${activity.type}`}>
                {activity.type === "user" && <Users size={19} />}
                {activity.type === "order" && <ShoppingCart size={19} />}
                {activity.type === "success" && <CheckCircle size={19} />}
                {activity.type === "warning" && <AlertCircle size={19} />}
              </div>

              <div className="activity-details">
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
              </div>

              <div className="activity-time">
                <Clock size={14} />
                <span>{activity.time}</span>
              </div>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
