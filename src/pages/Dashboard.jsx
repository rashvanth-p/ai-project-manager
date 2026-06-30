
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalAnalyses: 0,
    averageTeamSize: 0,
    latestProject: "Loading...",
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get("/api/dashboard");
      setStats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <div className="container mt-5">

        <h2 className="mb-4">AI Project Management Dashboard</h2>

        <div className="row">

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>Total Projects</h5>
              <h2>{stats.totalProjects}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>AI Analyses</h5>
              <h2>{stats.totalAnalyses}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>Average Team Size</h5>
              <h2>{stats.averageTeamSize}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>Latest Project</h5>
              <h6>{stats.latestProject}</h6>
            </div>
          </div>

        </div>

        <div className="mt-5">

          <Link
            to="/create-project"
            className="btn btn-primary me-3"
          >
            Create Project
          </Link>

          <Link
            to="/history"
            className="btn btn-success me-3"
          >
            Project History
          </Link>

          

        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;
