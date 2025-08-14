import express from "express";
import { requireAuth } from "@clerk/express";
import {
  getUserProgress,
  triggerAchievement,
  resetUserProgress
} from "../controllers/progressController.js";

const router = express.Router();

console.log('📊 progressRoutes.js loaded!');

// Test routes
router.get("/progress-simple-test", (req, res) => {
  console.log('✅ Simple progress test route hit!');
  res.json({
    message: "Progress routes are working!",
    timestamp: new Date(),
    route: "/api/progress-simple-test"
  });
});

router.get("/progress-auth-test", requireAuth(), (req, res) => {
  console.log('✅ Authenticated progress test route hit!');
  res.json({
    message: "Authenticated progress route works!",
    userId: req.auth?.userId,
    timestamp: new Date()
  });
});

// Main routes - simplified parameter names
router.get("/progress/:userId", requireAuth(), getUserProgress);
router.post("/progress/:userId/trigger", requireAuth(), triggerAchievement);
router.delete("/progress/:userId/reset", requireAuth(), resetUserProgress);

console.log('📊 Progress router created successfully');

export default router;
