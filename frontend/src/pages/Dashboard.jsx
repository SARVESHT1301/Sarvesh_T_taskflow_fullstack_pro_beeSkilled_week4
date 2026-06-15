import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import "./Dashboard.css";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks/all");
      setTasks(response.data);
      calculateStats(response.data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (taskList) => {
    const total = taskList.length;
    const completed = taskList.filter((t) => t.status === "completed").length;
    const pending = total - completed;

    setStats({ total, completed, pending });
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>📊 Welcome, {user?.name}!</h1>
        <p>Here's your task management dashboard</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>📋 Total Tasks</h3>
          <p className="stat-number">{stats.total}</p>
        </div>
        <div className="stat-card">
          <h3>✅ Completed</h3>
          <p className="stat-number">{stats.completed}</p>
        </div>
        <div className="stat-card">
          <h3>⏳ Pending</h3>
          <p className="stat-number">{stats.pending}</p>
        </div>
        <div className="stat-card">
          <h3>📈 Progress</h3>
          <p className="stat-number">
            {stats.total === 0 ? "0" : Math.round((stats.completed / stats.total) * 100)}%
          </p>
        </div>
      </div>

      <div className="recent-tasks">
        <h2>📌 Recent Tasks</h2>
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks yet. Create your first task in the Board!</p>
        ) : (
          <div className="tasks-list">
            {tasks.slice(0, 5).map((task) => (
              <div key={task._id} className="recent-task-item">
                <span className="task-title">{task.title}</span>
                <span className={`status-badge status-${task.status}`}>
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
