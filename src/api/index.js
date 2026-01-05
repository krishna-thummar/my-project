import axios from "axios";

const API_URL = "http://localhost:8000"; // backend base - change if needed

// Axios instance with credentials enabled for cookies
const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Enable sending cookies with requests
});

// Helper to return demo data when backend not available
const safeRequest = async (fn, fallback) => {
  try {
    const res = await fn();
    return res?.data ?? res;
  } catch (err) {
    // console.warn("API unreachable, using fallback", err);
    return fallback;
  }
};

export const login = async (email, password) => {
  try {
    const res = await axiosInstance.post("/login", { email, password });
    // Store access token in localStorage
    localStorage.setItem("token", res.data.access_token);
    // Refresh token is automatically stored in httpOnly cookie by backend
    return res.data;
  } catch (err) {
    console.error("Login error:", err.response?.data || err.message);
    throw err;
  }
};

export const signup = async (data) => {
  try {
    const res = await axiosInstance.post("/signup", data);
    // Store access token in localStorage
    localStorage.setItem("token", res.data.access_token);
    // Refresh token is automatically stored in httpOnly cookie by backend
    return res.data;
  } catch (err) {
    console.error("Signup error:", err.response?.data || err.message);
    throw err;
  }
};

export const forgetPassword = async (email) => {
  try {
    const res = await axiosInstance.post("/forget-password", { email });
    return res.data;
  } catch (err) {
    console.error("Forget password error:", err.response?.data || err.message);
    throw err;
  }
};

// Refresh access token using refresh token from httpOnly cookie
export const refreshAccessToken = async () => {
  try {
    const res = await axiosInstance.post("/refresh");
    // Store new access token in localStorage
    localStorage.setItem("token", res.data.access_token);
    return res.data;
  } catch (err) {
    console.error("Token refresh error:", err.response?.data || err.message);
    // Clear localStorage if refresh fails
    localStorage.removeItem("token");
    throw err;
  }
};

// Request interceptor: Add Authorization header from localStorage
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Handle token expiration
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retrying, try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        await refreshAccessToken();
        // Retry original request with new token
        return axiosInstance(originalRequest);
      } catch (refreshErr) {
        // If refresh fails, redirect to login
        localStorage.removeItem("token");
        window.location.href = "/login";
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(error);
  }
);

export const getCounts = async () => {
  try {
    const token = localStorage.getItem("token");
    console.log("getCounts - token from localStorage:", token ? `${token.substring(0, 20)}...` : "NO TOKEN");
    
    if (!token) {
      console.warn("No token available for getCounts");
      return {
        userCount: 0,
        productCount: 0,
        categoryCount: 0,
        ownProductCount: 0,
      };
    }
    const res = await axiosInstance.get("/dashboard-counts");
    return res.data || {
      userCount: 0,
      productCount: 0,
      categoryCount: 0,
      ownProductCount: 0,
    };
  } catch (err) {
    console.error("getCounts error:", err.response?.data || err.message);
    return {
      userCount: 0,
      productCount: 0,
      categoryCount: 0,
      ownProductCount: 0,
    };
  }
};

// GET all products
export const getProducts = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("No token available for getProducts");
      return [];
    }
    const res = await axiosInstance.get("/products");
    return res.data || [];
  } catch (err) {
    console.error("getProducts error:", err.response?.data || err.message);
    return [];
  }
};

// ADD product
export const addProduct = async (product) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No authentication token");
    const res = await axiosInstance.post("/product", product);
    return res.data;
  } catch (err) {
    console.error("addProduct error:", err.response?.data || err.message);
    throw err;
  }
};

// UPDATE product
export const updateProduct = async (id, data) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No authentication token");
    const res = await axiosInstance.put(`/product/${id}`, data);
    return res.data;
  } catch (err) {
    console.error("updateProduct error:", err.response?.data || err.message);
    throw err;
  }
};

// DELETE product
export const deleteProduct = async (id) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No authentication token");
    const res = await axiosInstance.delete(`/product/${id}`);
    return res.data;
  } catch (err) {
    console.error("deleteProduct error:", err.response?.data || err.message);
    throw err;
  }
};

// GET categories (needed for dropdown)
export const getCategories = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("No token available for getCategories");
      return [];
    }
    const res = await axiosInstance.get("/categories");
    return res.data || [];
  } catch (err) {
    console.error("getCategories error:", err.response?.data || err.message);
    return [];
  }
};

export const getUsers = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("No token available for getUsers");
      return [];
    }
    const res = await axiosInstance.get("/users");
    return res.data || [];
  } catch (err) {
    console.error("getUsers error:", err.response?.data || err.message);
    throw err;
  }
};

export const deleteUser = async (id) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No authentication token");
    const res = await axiosInstance.delete(`/user/${id}`);
    return res.data;
  } catch (err) {
    console.error("deleteUser error:", err.response?.data || err.message);
    throw err;
  }
};