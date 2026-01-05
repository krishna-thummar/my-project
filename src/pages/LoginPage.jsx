import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/index";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token) {
      if (role === "admin") navigate("/dashboard", { replace: true });
      else navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login(email, password);
      
      const user = res.user;
      const token = res.access_token;

      if (!user || !token) throw new Error("Invalid credentials");

      // Save JWT token and role from backend
      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role || "user");

      // Redirect to dashboard
      navigate("/dashboard", { replace: true });
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="container">
      <div className="header"><h2>Login</h2></div>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
        </div>

        <div className="form-row">
          <input
            value={password}  
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
          />
        </div>

        <div className="form-row">
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Logging..." : "Login"}
          </button>
        </div>
      </form>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Link to="/signup">Signup</Link>
        <Link to="/forget-password">Forgot password?</Link>
      </div>
    </div>
  );
}
