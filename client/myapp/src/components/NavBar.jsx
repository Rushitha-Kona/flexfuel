import React, { useState } from "react";
import { 
  Menu,
  X,
  LayoutDashboard,
  Dumbbell,
  Utensils,
  Bot,
  BookText,
  Video,
  Trophy,
  Award,
  Bell,
  User,
  Flame
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/" },
    { name: "Workouts", icon: <Dumbbell size={20} />, path: "/workouts" },
    { name: "Meal Planner", icon: <Utensils size={20} />, path: "/meal-planner" },
    // ... other nav items
  ];

  // Determine active page based on current route
  const getActivePage = () => {
    const currentPath = location.pathname;
    const item = navItems.find(item => item.path === currentPath);
    return item ? item.name : "Dashboard";
  };

  const handleItemClick = () => {
    setShowDropdown(false);
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className={`top-nav ${showDropdown ? "dropdown-open" : ""}`}>
        {!showDropdown && (
          <button className="hamburger-btn" onClick={() => setShowDropdown(true)}>
            <Menu size={24} />
          </button>
        )}
        <div className="logo">FLEXFUEL</div>
        <div className="header-right">
          <div className="streak-badge">
            <Flame size={18} />
            <span>5-day streak</span>
          </div>
          <button className="profile-btn">R</button>
        </div>
      </nav>

      {/* Dropdown Menu */}
      {showDropdown && (
        <div className="dropdown-menu">
          <div className="dropdown-header">
            <span className="dropdown-logo"></span>
            <button className="close-btn" onClick={() => setShowDropdown(false)}>
              <X size={24} />
            </button>
          </div>
          {navItems.map((item) => (
            <Link
              to={item.path}
              className={`dropdown-item ${getActivePage() === item.name ? "active" : ""}`}
              key={item.name}
              onClick={handleItemClick}
            >
              <div className="dropdown-icon">{item.icon}</div>
              <span>{item.name}</span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default NavBar;