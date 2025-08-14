import React from "react";


const Dashboard = () => {
  return (
    <div>
     
      <div className="main-content">
        <div className="content">
          <h1 className="header-title">FlexFuel Dashboard</h1>
          <h2>Welcome to Your Fitness Journey</h2>
          <p>Track your progress, plan your meals, and achieve your goals!</p>
          
          <div className="stats-container">
            <div className="stat-card">
              <h3>Calories Burned</h3>
              <p className="stat-value">2,847</p>
              <p className="stat-change">+1% from last week</p>
            </div>
            
            <div className="stat-card">
              <h3>Workouts This Week</h3>
              <p className="stat-value">5</p>
              <p className="stat-change">+2 from last week</p>
            </div>
            
            <div className="stat-card">
              <h3>Goal Progress</h3>
              <p className="stat-value">73%</p>
              <p className="stat-change">+0% from last week</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;