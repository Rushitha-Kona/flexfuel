import React, { useState } from "react";
import Achievements from "../components/Achievements";
import ProgressOverview from "../components/ProgressOverview";
import "../components/achievements.css";

const AchievementsPage = () => {
  const [filter, setFilter] = useState("all");

  const overviewData = {
    totalDaysWorkedOut: 13,
    currentStreak: 13,
    bestStreak: 15,
    yogaSessions: 8,
    monthlyYogaTarget: 12
  };

  return (
    <div className="achievements-container">
      <div className="achievements-title">
        <span className="icon">🏆</span> Your Fitness Achievements
      </div>
      <p>Collect badges as you progress on your fitness journey. Each milestone unlocks a new reward!</p>

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")} className={filter === "all" ? "active" : ""}>All</button>
        <button onClick={() => setFilter("unlocked")} className={filter === "unlocked" ? "active" : ""}>Unlocked</button>
        <button onClick={() => setFilter("in-progress")} className={filter === "in-progress" ? "active" : ""}>In Progress</button>
        <button onClick={() => setFilter("locked")} className={filter === "locked" ? "active" : ""}>Locked</button>
      </div>

      <Achievements filter={filter} />

      <ProgressOverview overview={overviewData} />
    </div>
  );
};

export default AchievementsPage;
