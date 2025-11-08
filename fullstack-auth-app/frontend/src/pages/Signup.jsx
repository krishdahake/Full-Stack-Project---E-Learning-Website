import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    const ok = await signup(name, email, password);
    if (ok) navigate("/dashboard");
    else setErr("Signup failed. Try a different email.");
  };

  return (
    <section className="auth-wrapper">
      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="brand-badge"></span>
          <h2 style={{ margin: 0 }}>Create your Learn Better account</h2>
        </div>
        <p className="muted" style={{ marginTop: 0 }}>Start learning in minutes.</p>

        {err && (
          <div className="pill" style={{ borderColor: "#6b2d2d", background: "#2a0f13", color: "#ffc7c7" }}>
            {err}
          </div>
        )}

        <form onSubmit={onSubmit} style={{ marginTop: 10 }}>
          <label className="label">Full Name</label>
          <input className="input" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Alex Learner" required />

          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required />

          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Create a password" required />

          <button className="btn btn-primary" type="submit" style={{ marginTop: 12, width: "100%" }}>
            Sign Up
          </button>
        </form>

        <p className="muted" style={{ marginTop: 12 }}>
          Have an account? <Link to="/login">Log in</Link>
        </p>
      </div>

      <div className="auth-illustration">
        <img
          src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop"
          alt="Team"
        />
      </div>
    </section>
  );
}
