import { useEffect, useState } from "react";
import axiosApiData from "../api/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    newUsers: 0,
    inactive: 0,
    chartData: [],
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDashboardData() {
      setLoading(true);
      setError(null);

      try {
        const response = await axiosApiData.get("/users");
        const users = response.data.users;

        const total = users.length;

        const chartData = [
          { month: "Jan", users: Math.round(total * 0.15) },
          { month: "Feb", users: Math.round(total * 0.25) },
          { month: "Mar", users: Math.round(total * 0.4) },
          { month: "Apr", users: Math.round(total * 0.55) },
          { month: "May", users: Math.round(total * 0.65) },
          { month: "Jun", users: Math.round(total * 0.72) },
          { month: "Jul", users: Math.round(total * 0.78) },
          { month: "Aug", users: Math.round(total * 0.83) },
          { month: "Sep", users: Math.round(total * 0.88) },
          { month: "Oct", users: Math.round(total * 0.92) },
          { month: "Nov", users: Math.round(total * 0.96) },
          { month: "Dec", users: total },
        ];

        const active = users.filter((u) => u.age < 50).length;
        const inactive = total - active;
        const newUsers = Math.floor(total * 0.2);

        setStats({
          total,
          active,
          inactive,
          newUsers,
          chartData,
        });
      } catch {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <section className="dashboard">
      <h2 className="dashboard-title">Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Users</p>
          <h3>{stats.total}</h3>
        </div>

        <div className="stat-card">
          <p>Active Users</p>
          <h3>{stats.active}</h3>
        </div>

        <div className="stat-card">
          <p>New Users</p>
          <h3>{stats.newUsers}</h3>
        </div>

        <div className="stat-card">
          <p>Inactive Users</p>
          <h3>{stats.inactive}</h3>
        </div>
      </div>

      <div className="chart-card">
        <h3>User Growth</h3>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stats.chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
