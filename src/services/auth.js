import api from "./api";

export const registerUser = async (name, email, password) => {
  const response = await api.post("/api/register", {
    name,
    email,
    password,
  });

  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await api.post("/api/login", {
    email,
    password,
  });

  return response.data;
};