import React, { useState } from "react";
import { signupUser, loginUser } from "../api/api";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    const data = await signupUser(name, email, password);
    if (data && data.token) {
      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
      return;
    }
    if (data && data.user) {
      const loginRes = await loginUser(email, password);
      if (loginRes && loginRes.token) {
        window.location.href = "/dashboard";
        return;
      }
    }
    alert(data && data.message ? data.message : "Signup failed");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create your account</h2>
        <p className="auth-subtitle">It takes less than a minute.</p>
        <input className="auth-input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="auth-input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="auth-input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="primary-btn" onClick={handleSubmit}>Sign up</button>
        <p className="auth-alt">Already have an account? <a href="/login">Log in</a></p>
      </div>
    </div>
  );
};

export default Signup;
