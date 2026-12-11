
import { useState } from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { TrendingUp } from "lucide-react";

function AnalyticsChart() {
  const [period, setPeriod] = useState("Weekly");

  const chartData = {
    Weekly: [
      { name: "Mon", revenue: 1200, orders: 40 },
      { name: "Tue", revenue: 1800, orders: 55 },
      { name: "Wed", revenue: 1500, orders: 48 },
      { name: "Thu", revenue: 2500, orders: 75 },
      { name: "Fri", revenue: 2200, orders: 68 },
      { name: "Sat", revenue: 3000, orders: 90 },
      { name: "Sun", revenue: 2800, orders: 85 },
    ],

    Monthly: [
      { name: "Week 1", revenue: 8000, orders: 180 },
      { name: "Week 2", revenue: 11000, orders: 250 },
      { name: "Week 3", revenue: 9500, orders: 220 },
      { name: "Week 4", revenue: 14000, orders: 320 },
    ],

    Yearly: [
      { name: "Jan", revenue: 12000, orders: 250 },
      { name: "Feb", revenue: 15000, orders: 300 },
      { name: "Mar", revenue: 18000, orders: 380 },
      { name: "Apr", revenue: 16000, orders: 350 },
      { name: "May", revenue: 22000, orders: 450 },
      { name: "Jun", revenue: 24500, orders: 520 },
      { name: "Jul", revenue: 21000, orders: 470 },
      { name: "Aug", revenue: 27000, orders: 580 },
      { name: "Sep", revenue: 25000, orders: 540 },
      { name: "Oct", revenue: 30000, orders: 650 },
      { name: "Nov", revenue: 28000, orders: 610 },
      { name: "Dec", revenue: 34000, orders: 720 },
    ],
  };

  return (
    <div className="analytics-chart">

      <div className="chart-heading">
        <div className="chart-summary">
          <div className="chart-icon">
            <TrendingUp size={20} />
          </div>

          <div>
            <h3>Revenue Overview</h3>
            <p>Revenue and orders performance</p>
          </div>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="chart-filter"
        >
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
          <option value="Yearly">Yearly</option>
        </select>
      </div>

      <div className="chart-legend">
        <span>
          <i className="revenue-dot"></i>
          Revenue
        </span>

        <span>
          <i className="orders-dot"></i>
          Orders
        </span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart
            data={chartData[period]}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="revenueGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#635bff"
                  stopOpacity={0.25}
                />
                <stop
                  offset="95%"
                  stopColor="#635bff"
                  stopOpacity={0}
                />
              </linearGradient>

              <linearGradient
                id="ordersGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#06b6d4"
                  stopOpacity={0.2}
                />
                <stop
                  offset="95%"
                  stopColor="#06b6d4"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#eeeeee"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#888", fontSize: 12 }}
            />

            <YAxis
              yAxisId="revenue"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#888", fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
            />

            <YAxis
              yAxisId="orders"
              orientation="right"
              hide
              domain={[0, "auto"]}
            />

            <Tooltip
              formatter={(value, name) => [
                name === "Revenue"
                  ? `$${value.toLocaleString()}`
                  : value,
                name,
              ]}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #eee",
              }}
            />

            <Area
              yAxisId="revenue"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#635bff"
              strokeWidth={3}
              fill="url(#revenueGradient)"
              activeDot={{ r: 6 }}
            />

            <Area
              yAxisId="orders"
              type="monotone"
              dataKey="orders"
              name="Orders"
              stroke="#06b6d4"
              strokeWidth={3}
              fill="url(#ordersGradient)"
              activeDot={{ r: 6 }}
            />

          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default AnalyticsChart;
