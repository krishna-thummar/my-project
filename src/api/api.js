import axios from "axios";

const API_URL = "http://localhost:8000";

// Login API
export const loginUser = (email, password) => {
  return axios.post(`${API_URL}/login`, { email, password });
};

// Signup API
export const signupUser = (data) => {
  return axios.post(`${API_URL}/signup`, data);
};

// Forget password API
export const forgetPassword = (email) => {
  return axios.post(`${API_URL}/forget-password`, { email });
};

// Dashboard counts
export const getCounts = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_URL}/dashboard-counts`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
