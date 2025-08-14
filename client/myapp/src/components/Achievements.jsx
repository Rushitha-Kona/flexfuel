import React from "react";
import AchievementBadge from "./AchievementBadge";
import "./achievements.css";
import { FaRunning, FaSpa, FaFire, FaRocket,  FaBullseye, FaHeart, FaCalendarAlt,FaDumbbell,FaStar } from "react-icons/fa";

const Achievements = ({ filter }) => {
const badges = [
    {
      title: "5-Day Streak",
      desc: "Complete workouts for 5 consecutive days",
      progress: 100,
      current: 13,
      total: 5,
      unlocked: true,
      icon: <FaFire />
    },
    {
      title: "10-Day Streak", 
      desc: "Complete workouts for 10 consecutive days",
      progress: 100,
      current: 13,
      total: 10,
      unlocked: true,
      icon: <FaFire />
    },
    {
      title: "15-Day Streak",
      desc: "Complete workouts for 15 consecutive days", 
      progress: 87,
      current: 13,
      total: 15,
      unlocked: false,
      icon: <FaFire />
    },
    {
      title: "30-Day Streak",
      desc: "Complete workouts for 30 consecutive days",
      progress: 43,
      current: 13,
      total: 30,
      unlocked: false,
      icon: <FaFire />
    },
    {
      title: "First Workout",
      desc: "Complete your very first workout",
      progress: 100,
      current: 23,
      total: 1,
      unlocked: true,
      icon: <FaRocket />
    },
    {
      title: "10 Workouts",
      desc: "Complete 10 total workouts", 
      progress: 100,
      current: 23,
      total: 10,
      unlocked: true,
      icon: <FaDumbbell />
    },
    {
      title: "25 Workouts",
      desc: "Complete 25 total workouts",
      progress: 92,
      current: 23,
      total: 25,
      unlocked: false,
      icon: < FaBullseye/>
    },
    {
      title: "Yoga Beginner",
      desc: "Complete 5 yoga sessions",
      progress: 100,
      current: 8,
      total: 5,
      unlocked: true,
      icon: <FaHeart />
    },
    {
      title: "Mindful Master",
      desc: "Complete 7 consecutive days of yoga",
      progress: 86,
      current: 6,
      total: 7,
      unlocked: false,
      icon: <FaStar />
    },
    {
      title: "Weekend Warrior",
      desc: "Complete workouts on both weekend days",
      progress: 50,
      current: 1,
      total: 2,
      unlocked: false,
      icon: <FaCalendarAlt />
    },
  ];

  const filteredBadges = badges.filter(badge => {
    if (filter === "unlocked") return badge.unlocked;
    if (filter === "locked") return !badge.unlocked && badge.progress === 0;
    if (filter === "in-progress") return !badge.unlocked && badge.progress > 0;
    return true;
  });

  return (
    <div className="achievements-grid">
      {filteredBadges.map((badge, index) => (
        <AchievementBadge key={index} {...badge} />
      ))}
    </div>
  );
};

export default Achievements;