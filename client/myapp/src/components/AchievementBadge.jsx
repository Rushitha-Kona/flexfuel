import React from "react";
import "./achievements.css";

function AchievementBadge({ icon, title, desc, current = 0, total, unlocked = false }) {
  const percentage = Math.min(100, (current / total) * 100);
  const isUnlocked = unlocked || (current >= total);

  return (
    <div className="badge-container">
      <div className={`badge-icon ${isUnlocked ? "badge-unlocked" : "badge-locked"}`}>
        {icon}
      </div>
      <div className="badge-name">{title}</div>

      {/* Hover Tooltip */}
      <div className="badge-tooltip">
        <p className="badge-desc">{desc}</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
    </div>
  );
}

export default AchievementBadge;
