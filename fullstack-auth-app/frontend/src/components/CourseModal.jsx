import React from "react";

export default function CourseModal({ course, onClose }) {
  if (!course) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <h2 style={{ margin:0 }}>{course.title}</h2>
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
        <p className="muted" style={{ marginTop:4 }}>{course.level}</p>
        <img src={course.img} alt={course.title} style={{ borderRadius:12, marginTop:8 }} />
        <p style={{ marginTop:10 }}>{course.desc}</p>
        <div style={{ display:"flex", gap:10 }}>
          <button className="btn btn-primary">Enroll Now</button>
          <button className="btn btn-ghost" onClick={onClose}>Maybe later</button>
        </div>
      </div>
    </div>
  );
}
