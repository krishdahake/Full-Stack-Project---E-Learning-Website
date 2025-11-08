import React from "react";

export default function CoursesGrid({ courses, onOpen }) {
  return (
    <div className="grid grid-3">
      {courses.map((c) => (
        <article className="card" key={c.id}>
          <img className="course-img" src={c.img} alt={c.title} />
          <h3>{c.title}</h3>
          <p className="muted">{c.level}</p>
          <p>{c.desc}</p>
          <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={()=>onOpen(c)}>
            View Details
          </button>
        </article>
      ))}
    </div>
  );
}
