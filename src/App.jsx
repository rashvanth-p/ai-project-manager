import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateProject from "./pages/CreateProject";
import ProjectDetails from "./pages/ProjectDetails";
import ProjectHistory from "./pages/ProjectHistory";
import AIResult from "./components/AIResult";
import EditProject from "./pages/EditProject";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-project" element={<CreateProject />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="/history" element={<ProjectHistory />} />
        <Route path="/project/:id/edit" element={<EditProject />} />

        {/* Add this line */}
        <Route path="/result" element={<AIResult />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;