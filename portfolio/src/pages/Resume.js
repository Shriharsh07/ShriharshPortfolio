import React from "react";

export default function Resume() {
  return (
    <section className="terminal page-content resume-page">
      <div className="prompt">📄 My Resume</div>

      <iframe
        src="/resume.pdf"
        title="resume"
        style={{ 
          width: "100%", 
          height: "80vh",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          borderRadius: "12px",
          marginTop: "20px",
          marginBottom: "20px"
        }}
      />

      <a className="download-link" href="/resume.pdf" download>
        ⬇️ Download Resume
      </a>
    </section>
  );
}
