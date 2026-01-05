import axios from "axios";

const API_URL = "http://localhost:8000";

// Helper to get Authorization header
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("No authentication token found");
  }
  return { Authorization: `Bearer ${token}` };
};

// Get all categories
export const getCategories = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("No token available for getCategories");
      return { data: [] };
    }
    return axios.get(`${API_URL}/categories`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  } catch (err) {
    console.error("getCategories error:", err.message);
    throw err;
  }
};

// Add category
export const addCategory = async (name) => {
  try {
    return axios.post(`${API_URL}/category`, { name }, {
      headers: getAuthHeader()
    });
  } catch (err) {
    console.error("addCategory error:", err.message);
    throw err;
  }
};

// Update category
export const updateCategory = async (id, name) => {
  try {
    return axios.put(`${API_URL}/category/${id}`, { name }, {
      headers: getAuthHeader()
    });
  } catch (err) {
    console.error("updateCategory error:", err.message);
    throw err;
  }
};

// Delete category
export const deleteCategory = async (id) => {
  try {
    return axios.delete(`${API_URL}/category/${id}`, {
      headers: getAuthHeader()
    });
  } catch (err) {
    console.error("deleteCategory error:", err.message);
    throw err;
  }
};

