
import { useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function CreateProject() {
  const navigate = useNavigate();

  const [project, setProject] = useState({
    projectName: "",
    clientName: "",
    projectType: "",
    customProjectType: "",
    description: "",
  });

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalProject = {
      ...project,
      projectType:
        project.projectType === "Other"
          ? project.customProjectType
          : project.projectType,
    };

    try {
      const response = await api.post(
        "/api/projects/analyze",
        finalProject
      );

      localStorage.setItem(
        "aiResult",
        JSON.stringify(response.data)
      );

      navigate("/result");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Layout>
      <h2 className="mb-4">Create New Project</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Project Name</label>
          <input
            type="text"
            name="projectName"
            className="form-control"
            value={project.projectName}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Client Name</label>
          <input
            type="text"
            name="clientName"
            className="form-control"
            value={project.clientName}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Project Type</label>

          <select
            name="projectType"
            className="form-select"
            value={project.projectType}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="Web Application">Web Application</option>
            <option value="Mobile Application">Mobile Application</option>
            <option value="E-Commerce Platform">E-Commerce Platform</option>
            <option value="CRM System">CRM System</option>
            <option value="ERP System">ERP System</option>
            <option value="AI Application">AI Application</option>
            <option value="Healthcare System">Healthcare System</option>
            <option value="Education Platform">Education Platform</option>
            <option value="Finance Application">Finance Application</option>
            <option value="Social Media Platform">Social Media Platform</option>
            <option value="Inventory Management System">
              Inventory Management System
            </option>
            <option value="Hotel Management System">
              Hotel Management System
            </option>
            <option value="Hospital Management System">
              Hospital Management System
            </option>
            <option value="Learning Management System">
              Learning Management System
            </option>
            <option value="Food Delivery Platform">
              Food Delivery Platform
            </option>
            <option value="Real Estate Platform">
              Real Estate Platform
            </option>
            <option value="Custom Software">
              Custom Software
            </option>
            <option value="Other">Other</option>
          </select>

          {project.projectType === "Other" && (
            <input
              type="text"
              name="customProjectType"
              className="form-control mt-3"
              placeholder="Enter Project Type"
              value={project.customProjectType}
              onChange={handleChange}
            />
          )}
        </div>

        <div className="mb-3">
          <label>Description</label>

          <textarea
            rows="6"
            name="description"
            className="form-control"
            value={project.description}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Generate AI Plan
        </button>

      </form>
    </Layout>
  );
}

export default CreateProject;
