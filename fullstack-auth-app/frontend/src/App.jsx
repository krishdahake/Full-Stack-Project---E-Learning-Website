import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import Home, { COURSES } from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import CoursesGrid from "./components/CoursesGrid.jsx";

// helper for default theme
const getInitialTheme = () => {
  const saved = localStorage.getItem("theme");
  if (saved) return saved;
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export default function App() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState(getInitialTheme());
  const navigate = useNavigate();

  // apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="container">
      {/* Header */}
      <header className="nav">
        <Link
          to="/"
          className="brand"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          <span className="brand-badge"></span>
          <span>Learn&nbsp;Better</span>
        </Link>

        <nav className="nav-links">
          <Link
            className="nav-link"
            to="/#courses"
            onClick={() => navigate("/#courses")}
          >
            Courses
          </Link>
          <a className="nav-link" href="/#mylearning">
            My Learning
          </a>

          {/* ✅ Fixed toggle label */}
          <button
            className="toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
          </button>

          {!user ? (
            <>
              <Link className="btn btn-ghost" to="/login">
                Login
              </Link>
              <Link className="btn btn-primary" to="/signup">
                Sign up
              </Link>
            </>
          ) : (
            <>
              <span className="pill">Hi, {user.name}</span>
              <button className="btn btn-ghost" onClick={logout}>
                Logout
              </button>
              <Link className="btn btn-primary" to="/dashboard">
                Dashboard
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <div className="card" style={{ marginBottom: 16 }}>
                <h2>🎉 Your Dashboard</h2>
                <p className="muted">
                  Welcome back! Continue where you left off.
                </p>
              </div>

              {/* Show courses on the dashboard too */}
              <h2 className="section-title">Recommended for you</h2>
              <CoursesGrid courses={COURSES} onOpen={() => {}} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* Footer */}
      <footer className="footer" id="about">
        <span>
          © {new Date().getFullYear()} Learn Better — E-Learning that feels
          premium.
        </span>
        <span className="muted">
          Built with MERN • JWT Auth • Responsive UI • Theme toggle
        </span>
      </footer>
    </div>
  );
}

function CoursesPage() {
  return (
    <div>
      <div className="card" style={{ marginBottom: 16 }}>
        <h2>All Courses</h2>
        <p className="muted">
          Explore our growing library of hands-on content.
        </p>
      </div>
      <CoursesGrid courses={COURSES} onOpen={() => {}} />
    </div>
  );
}
