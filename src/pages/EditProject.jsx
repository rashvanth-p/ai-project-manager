
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../services/api";

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState({
    projectName: "",
    clientName: "",
    projectType: "",
    description: "",
  });

  useEffect(() => {
    loadProject();
  }, []);

  const loadProject = async () => {
    try {
      const response = await api.get(`/api/projects/${id}`);

      setProject({
        projectName: response.data.project_name,
        clientName: response.data.client_name,
        projectType: response.data.project_type,
        description: response.data.description,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  const updateProject = async () => {
    try {
      await api.put(`/api/projects/${id}`, project);

      alert("Project Updated Successfully");

      navigate(`/project/${id}`);
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  return (
    <Layout>
      <div className="container mt-5">

        <h2 className="mb-4">Edit Project</h2>

        <div className="mb-3">
          <label className="form-label">Project Name</label>
          <input
            type="text"
            name="projectName"
            className="form-control"
            value={project.projectName}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Client Name</label>
          <input
            type="text"
            name="clientName"
            className="form-control"
            value={project.clientName}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Project Type</label>
          <input
            type="text"
            name="projectType"
            className="form-control"
            value={project.projectType}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="6"
            value={project.description}
            onChange={handleChange}
          />
        </div>

        <button
          className="btn btn-primary me-2"
          onClick={updateProject}
        >
          Update Project
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate(`/project/${id}`)}
        >
          Cancel
        </button>

      </div>
    </Layout>
  );
}

export default EditProject;
