import React from "react";


const Workouts = () => {
  return (
    <div>
 
      <div className="main-content">
        <div className="content">
          <h1 className="header-title">Workouts</h1>
          <div className="workout-list">
            <div className="workout-card">
              <h3>Upper Body Strength</h3>
              <p>Completed: 3 times this week</p>
            </div>
            <div className="workout-card">
              <h3>Cardio Blast</h3>
              <p>Completed: 2 times this week</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workouts;