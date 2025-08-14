import React from "react";
import "./progressOverview.css";

const ProgressOverview = ({ overview }) => {
  if (!overview) return null;

  return (
    <div className="progress-overview">
      <div className="progress-item">
        <h3>Total Days Worked Out</h3>
        <div className="progress-number">{overview.totalDaysWorkedOut}</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(overview.totalDaysWorkedOut / 30) * 100}%` }}></div>
        </div>
        <p>Target: 30 days</p>
      </div>

      <div className="progress-item">
        <h3>Current Streak</h3>
        <div className="progress-number">{overview.currentStreak}</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(overview.currentStreak / overview.bestStreak) * 100}%` }}></div>
        </div>
        <p>Best: {overview.bestStreak} days</p>
      </div>

      <div className="progress-item">
        <h3>Yoga Sessions</h3>
        <div className="progress-number">{overview.yogaSessions}</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(overview.yogaSessions / overview.monthlyYogaTarget) * 100}%` }}></div>
        </div>
        <p>This month</p>
      </div>
    </div>
  );
};

export default ProgressOverview;
