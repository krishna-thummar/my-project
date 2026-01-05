import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { getCategories, addCategory, updateCategory, deleteCategory } from "../api/category";

export default function CategoryPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  const loadCategories = async () => {
    const token = localStorage.getItem("token");
    
    // Check if token exists, if not redirect to login
    if (!token) {
      console.warn("No token found, redirecting to login");
      navigate("/", { replace: true });
      return;
    }

    try {
      setLoading(true);
      const res = await getCategories();
      setCategories(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error loading categories:", err);
      // If 401 error, redirect to login
      if (err.response?.status === 401) {
        console.warn("Token expired or invalid, redirecting to login");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/", { replace: true });
      }
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCategories(); }, []);

  const handleAdd = async () => {
    if (!newName) return alert("Enter category name");
    
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/", { replace: true });
      return;
    }

    try {
      await addCategory(newName);
      setNewName("");
      loadCategories();
    } catch (err) {
      console.error("Add category error:", err);
      if (err.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/", { replace: true });
      } else {
        alert("Error adding category: " + (err.response?.data?.detail || err.message || "Unknown error"));
      }
    }
  };

  const handleUpdate = async (id) => {
    const name = prompt("Enter new name");
    if (!name) return;
    try {
      await updateCategory(id, name);
      loadCategories();
    } catch (err) {
      alert("Error updating category: " + (err.message || "Unknown error"));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
      loadCategories();
    } catch (err) {
      alert("Error deleting category: " + (err.message || "Unknown error"));
    }
  };


  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: 220, width: "100%" }}>
        <Navbar title="Categories" />
        <div style={{ padding: 20 }}>
          {loading ? (
            <p>Loading categories...</p>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>Categories</h2>
                <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="New category" />
                <button onClick={handleAdd}>Add Category</button>
              </div>

              <table className="table" style={{ marginTop: 12 }}>
                <thead><tr><th>Name</th><th>Actions</th></tr></thead>
                <tbody>
                  {categories.length === 0 ? (
                    <tr><td colSpan="2">No categories available</td></tr>
                  ) : (
                    categories.map(c => (
                      <tr key={c.id}>
                        <td>{c.name}</td>
                        <td>
                          <button onClick={() => handleUpdate(c.id)} style={{ marginRight: 8 }}>Edit</button>
                          <button onClick={() => handleDelete(c.id)}>Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
