


// routes/calorieData.js
import express from 'express';
const router = express.Router();
// Static dummy data for our specific user
const userData = {
  'rushithakona@gmail.com': {
    daily: [420, 380, 450, 320, 480, 390, 410],
    weekly: [2800, 2650, 2900, 2400, 2750, 2600, 2850],
    monthly: [12000, 11500, 12800, 10500, 12200, 11800, 12400]
  }
};

router.get('/:email', (req, res) => {
  const { email } = req.params;
  
  if (userData[email]) {
    res.json({
      success: true,
      data: userData[email]
    });
  } else {
    res.json({
      success: false,
      message: 'No calorie data found for this user'
    });
  }
});

export default router;