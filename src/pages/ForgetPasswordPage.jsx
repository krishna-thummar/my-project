import React, { useState } from "react";
import { forgetPassword } from "../api/index";
import { Link } from "react-router-dom";

export default function ForgetPasswordPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await forgetPassword(email);
      alert("If an account exists we sent an email (demo).");
    } catch (err) {
      alert("Request failed.");
    }
  };

  return (
    <div className="container">
      <h2>Forget Password</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>

        <div className="form-row">
          <button className="btn" type="submit">Send Reset Link</button>
        </div>
      </form>

      <div style={{ marginTop: 8 }}>
        <Link to="/">Back to Login</Link>
      </div>
    </div>
  );
}
