import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/Layout";
function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState(null);

  useEffect(() => {
    loadProject();
  }, []);

  const loadProject = async () => {
    const response = await api.get(`/api/projects/${id}`);
    setProject(response.data);
  };

  if (!project) {
    return <h2>Loading...</h2>;
  }

  return (
    <Layout>
    <div className="container mt-4">

      <Link
        to={`/project/${project.id}/edit`}
        className="btn btn-warning mb-3"
      >
        Edit Project
      </Link>

      <h2>{project.project_name}</h2>

      {/* rest of your page */}

    </div>
    </Layout>
  );
}

export default ProjectDetails;