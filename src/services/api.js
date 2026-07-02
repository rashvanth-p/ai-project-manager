import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-project-manager-backend-4clk.onrender.com",
});

export default api;