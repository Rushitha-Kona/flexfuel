import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/DashBoard";
// Uncomment these when you create these components
// import Workouts from "./pages/Workouts";
// import MealPlanner from "./pages/MealPlanner";
// import Progress from "./pages/Progress";
// import Layout from "./components/Layout";
// import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Dashboard Route */}
           <Route path="/dashboard/:email?" element={<Dashboard userEmail ={"rushithakona@gmail.com"}/>} />
        
        {/* Uncomment and add these routes when ready */}
        {/* <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="workouts" element={<Workouts />} />
          <Route path="meal-planner" element={<MealPlanner />} />
          <Route path="progress" element={<Progress />} />
        </Route>
        
        <Route path="*" element={<NotFound />} />
        */}
      </Routes>
    </Router>
  );
}

export default App;