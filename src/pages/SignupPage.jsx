import React, { useState } from "react";
import { signup } from "../api/index";

import { useNavigate, Link } from "react-router-dom";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await signup(form);
      if(res){
        alert("Signup successful. Now logged in!");
        navigate("/dashboard", { replace: true });
      } else {
        alert('Something went wrong');
      }
    } catch (err) {
      alert("Signup failed: " + (err.response?.data?.detail || err.message));
    }
  };

  return (
    <div className="container">
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-row"><input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} /></div>
        <div className="form-row"><input placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} /></div>
        <div className="form-row"><input placeholder="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})} /></div>

        <div className="form-row">
          <select value={form.role} onChange={(e)=>setForm({...form, role: e.target.value})}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="form-row">
          <button className="btn" type="submit">Create account</button>
        </div>
      </form>

      <div style={{ marginTop: 8 }}>
        <Link to="/">Back to Login</Link>
      </div>
    </div>
  );
}
