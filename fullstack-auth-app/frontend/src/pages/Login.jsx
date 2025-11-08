import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    const ok = await login(email, password);
    if (ok) navigate("/dashboard");
    else setErr("Invalid email or password");
  };

  return (
    <section className="auth-wrapper">
      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="brand-badge"></span>
          <h2 style={{ margin: 0 }}>Learn Better</h2>
        </div>
        <p className="muted" style={{ marginTop: 0 }}>Welcome back! Log in to continue your journey.</p>

        {err && (
          <div className="pill" style={{ borderColor: "#6b2d2d", background: "#2a0f13", color: "#ffc7c7" }}>
            {err}
          </div>
        )}

        <form onSubmit={onSubmit} style={{ marginTop: 10 }}>
          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required />

          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" required />

          <button className="btn btn-primary" type="submit" style={{ marginTop: 12, width: "100%" }}>
            Log In
          </button>
        </form>

        <p className="muted" style={{ marginTop: 12 }}>
          New here? <Link to="/signup">Create your account</Link>
        </p>
      </div>

      <div className="auth-illustration">
        <img
          src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop"
          alt="Study"
        />
      </div>
    </section>
  );
}
