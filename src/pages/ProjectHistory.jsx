
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../services/api";

function ProjectHistory() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await api.get("/api/projects");
      setProjects(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/api/projects/${id}`);

      alert("Project deleted successfully");

      fetchProjects();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  return (
    <Layout>
      <div className="container mt-4">
        <h2 className="mb-4">Project History</h2>

        <table className="table table-bordered table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Project</th>
              <th>Client</th>
              <th>Type</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>{project.id}</td>

                <td>{project.project_name}</td>

                <td>{project.client_name}</td>

                <td>{project.project_type}</td>

                <td>{project.created_at}</td>

                <td>
                  <Link
                    to={`/project/${project.id}`}
                    className="btn btn-primary btn-sm me-2"
                  >
                    View
                  </Link>

                  <Link
                    to={`/project/${project.id}/edit`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteProject(project.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ProjectHistory;
