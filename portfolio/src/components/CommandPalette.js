import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const COMMANDS = [
  { key: "home", label: "🏠 Go Home", action: () => ({ route: "/" }) },
  {
    key: "projects",
    label: "🚀 Open Projects",
    action: () => ({ route: "/projects" }),
  },
  { key: "resume", label: "📄 View Resume", action: () => ({ route: "/resume" }) },
  { key: "contact", label: "📧 Contact Me", action: () => ({ route: "/contact" }) },
  {
    key: "certifications",
    label: "🏆 Certifications",
    action: () => ({ route: "/certifications" }),
  },
  {
    key: "github",
    label: "💻 Open GitHub",
    action: () => ({ external: "https://github.com/Shriharsh07" }),
  },
  {
    key: "linkedin",
    label: "💼 Open LinkedIn",
    action: () => ({ external: "https://linkedin.com/in/shriharsh-pattar" }),
  },
];

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setSearch("");
  }, [open]);

  const handleRun = (cmd) => {
    const res = cmd.action();
    if (res.route) navigate(res.route);
    if (res.theme) {
      document.documentElement.setAttribute("data-theme", res.theme);
    }
    if (res.external) {
      window.open(res.external, "_blank", "noopener,noreferrer");
    }
    onClose();
  };

  const filteredCommands = COMMANDS.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  if (!open) return null;

  return (
    <div className="palette-overlay" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input
          type="text"
          placeholder="🔍 Search commands..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
        />
        <ul style={{ marginTop: "12px", listStyle: "none", padding: 0 }}>
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd) => (
              <li key={cmd.key} onClick={() => handleRun(cmd)}>
                {cmd.label}
              </li>
            ))
          ) : (
            <li style={{ opacity: 0.6, cursor: "default" }}>❌ No commands found</li>
          )}
        </ul>
      </div>
    </div>
  );
}
