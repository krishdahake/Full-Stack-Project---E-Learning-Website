import React, { useRef, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import CoursesGrid from "../components/CoursesGrid.jsx";
import CourseModal from "../components/CourseModal.jsx";

export const COURSES = [
  { id: 1, title: "JavaScript Essentials", level: "Beginner • 6h", desc: "Variables, DOM, ES6 and modern tooling.", img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, title: "React from Zero to Hero", level: "Intermediate • 10h", desc: "Hooks, Router, Context, API integration.", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, title: "Data Structures", level: "Beginner • 8h", desc: "Arrays, stacks, queues, trees and graphs.", img: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=1200&auto=format&fit=crop" },
  { id: 4, title: "Node & Express APIs", level: "Intermediate • 9h", desc: "REST, auth, database patterns, deployment.", img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop" },
  { id: 5, title: "MongoDB Practical", level: "Beginner • 5h", desc: "CRUD, queries, indexes, Atlas basics.", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop" },
  { id: 6, title: "Git & GitHub Mastery", level: "All Levels • 4h", desc: "Branching, PRs, workflows & teamwork.", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop" },
];

export default function Home() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);
  const coursesRef = useRef(null);
  const location = useLocation();

  // If URL contains #courses, scroll to it
  useEffect(() => {
    if (location.hash === "#courses" && coursesRef.current) {
      coursesRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location]);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div>
          <span className="badge">🚀 New: React course updated for 2025</span>
          <h1>Learn modern skills with gorgeous, hands-on courses</h1>
          <p className="muted">
            Curated bite-sized lessons, progress tracking, and a smooth dashboard.
            Join thousands leveling up with Learn Better.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <Link className="btn btn-primary" to={user ? "/dashboard" : "/signup"}>
              {user ? "Go to Dashboard" : "Start Learning Free"}
            </Link>
            <a className="btn btn-ghost" href="#courses">Browse Courses</a>
          </div>
        </div>
        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
            alt="Learning"
            style={{ borderRadius: 12, border: "1px solid var(--border)" }}
          />
          <p className="muted" style={{ marginTop: 10 }}>
            “The UI is beautiful and the flow is clean. Great for beginners.”
          </p>
        </div>
      </section>

      {/* Courses */}
      <h2 id="courses" ref={coursesRef} className="section-title">Popular Courses</h2>
      <CoursesGrid courses={COURSES} onOpen={setSelected} />

      {/* My Learning */}
      <h2 id="mylearning" className="section-title">My Learning</h2>
      <div className="grid grid-3">
        {user ? (
          <>
            <article className="card"><h3>JavaScript Essentials</h3><p className="muted">Progress</p><div className="progress"><span style={{ width: "40%" }}></span></div></article>
            <article className="card"><h3>React from Zero to Hero</h3><p className="muted">Progress</p><div className="progress"><span style={{ width: "15%" }}></span></div></article>
            <article className="card"><h3>Git & GitHub Mastery</h3><p className="muted">Progress</p><div className="progress"><span style={{ width: "60%" }}></span></div></article>
          </>
        ) : (
          <article className="card">
            <h3>Sign in to track your learning</h3>
            <p className="muted">Create an account to see progress, bookmarks and certificates.</p>
            <Link className="btn btn-primary" to="/signup">Create free account</Link>
          </article>
        )}
      </div>

      {/* Modal */}
      <CourseModal course={selected} onClose={()=>setSelected(null)} />
    </>
  );
}
