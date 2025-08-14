import React from "react";


const MealPlanner = () => {
  return (
    <div>
   
      <div className="main-content">
        <div className="content">
          <h1 className="header-title">Meal Planner</h1>
          <div className="meal-plan">
            <div className="meal-card">
              <h3>Breakfast</h3>
              <p>Oatmeal with berries</p>
            </div>
            <div className="meal-card">
              <h3>Lunch</h3>
              <p>Grilled chicken salad</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlanner;