import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getCategories,
} from "../api/index";

export default function ProductPage() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "user";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form States
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    category_id: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const token = localStorage.getItem("token");
    
    // Check if token exists, if not redirect to login
    if (!token) {
      console.warn("No token found, redirecting to login");
      navigate("/", { replace: true });
      return;
    }

    setLoading(true);
    
    // Load products
    try {
      const prods = await getProducts();
      setProducts(Array.isArray(prods) ? prods : []);
    } catch (err) {
      console.error("Error loading products:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/", { replace: true });
      }
      setProducts([]);
    }

    // Load categories separately - don't block if it fails
    try {
      const cats = await getCategories();
      setCategories(Array.isArray(cats) ? cats : []);
    } catch (err) {
      console.error("Error loading categories:", err);
      setCategories([]);
    }
    
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await updateProduct(editId, form);
        alert("Product updated!");
      } else {
        await addProduct(form);
        alert("Product Added!");
      }

      setForm({ name: "", price: "", quantity: "", category_id: "" });
      setEditId(null);
      loadData();
    } catch (err) {
      console.error("Error submitting product:", err);
      alert("Error: " + (err.response?.data?.detail || err.message || "Failed to save product"));
    }
  };

  const handleEdit = (p) => {
    setForm({
      name: p.name,
      price: p.price,
      quantity: p.quantity,
      category_id: p.category_id,
    });
    setEditId(p.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      try {
        await deleteProduct(id);
        alert("Product deleted!");
        loadData();
      } catch (err) {
        console.error("Error deleting product:", err);
        alert("Error: " + (err.response?.data?.detail || err.message || "Failed to delete product"));
      }
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: 220, width: "100%" }}>
        <Navbar title="Products" />

        <div style={{ padding: 20 }}>
          <h2>{editId ? "Edit Product" : "Add Product"}</h2>

          {loading ? (
            <p>Loading products...</p>
          ) : (
            <>
              {/* PRODUCT FORM */}
              <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
                <input
                  type="text"
                  placeholder="Product Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />

                <input
                  type="number"
                  placeholder="Price"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                />

                <input
                  type="number"
                  placeholder="Quantity"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                  required
                />

                <select
                  value={form.category_id}
                  onChange={(e) =>
                    setForm({ ...form, category_id: Number(e.target.value) })
                  }
                  required
                >
                  <option value="">
                    {categories.length === 0 ? "No categories available" : "Select Category"}
                  </option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <button type="submit" className="btn">
                  {editId ? "Update Product" : "Add Product"}
                </button>
              </form>

              {/* PRODUCT TABLE */}
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th style={{ width: 180 }}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.length === 0 && (
                    <tr>
                      <td colSpan="5">No products available</td>
                    </tr>
                  )}

                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.category_name}</td>
                      <td>{p.price}</td>
                      <td>{p.quantity}</td>

                      <td>
                        <button
                          style={{ marginRight: 10 }}
                          onClick={() => handleEdit(p)}
                        >Edit
                        </button>

                        <button onClick={() => handleDelete(p.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
