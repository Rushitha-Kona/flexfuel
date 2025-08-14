import express from "express";
import { requireAuth } from "@clerk/express";
import {
  getUserProgress,
  triggerAchievement,
  resetUserProgress
} from "../controllers/progressController.js";

const router = express.Router();

// DEBUG: Log when this file is loaded
console.log('📊 progressRoutes.js loaded!');

// Simple test route (no auth) - for debugging
router.get("/progress-simple-test", (req, res) => {
  console.log('✅ Simple progress test route hit!');
  res.json({
    message: "Progress routes are working!",
    timestamp: new Date(),
    route: "/api/progress-simple-test"
  });
});

// Test route with auth (for debugging auth)
router.get("/progress-auth-test", requireAuth(), (req, res) => {
  console.log('✅ Authenticated progress test route hit!');
  console.log('Auth userId:', req.auth?.userId);
  res.json({
    message: "Authenticated progress route works!",
    userId: req.auth?.userId,
    timestamp: new Date()
  });
});

// Main progress routes with detailed logging
router.get("/progress/:userId", requireAuth(), (req, res, next) => {
  console.log('📊 === GET /api/progress/:userId CALLED ===');
  console.log('   - URL params userId:', req.params.userId);
  console.log('   - Auth userId:', req.auth?.userId);
  console.log('   - Full URL:', req.originalUrl);
  console.log('   - Method:', req.method);
  console.log('   - Headers:', req.headers.authorization ? 'Auth header present' : 'No auth header');
  next();
}, getUserProgress);

router.post("/progress/:userId/trigger", requireAuth(), (req, res, next) => {
  console.log('📊 === POST /api/progress/:userId/trigger CALLED ===');
  console.log('   - URL params userId:', req.params.userId);
  console.log('   - Request body:', req.body);
  console.log('   - Auth userId:', req.auth?.userId);
  next();
}, triggerAchievement);

router.delete("/progress/:userId/reset", requireAuth(), (req, res, next) => {
  console.log('📊 === DELETE /api/progress/:userId/reset CALLED ===');
  console.log('   - URL params userId:', req.params.userId);
  console.log('   - Auth userId:', req.auth?.userId);
  next();
}, resetUserProgress);

// DEBUG: Log all routes when router is created
console.log('📊 Progress router created with routes:');
console.log('   - GET /progress-simple-test');
console.log('   - GET /progress-auth-test'); 
console.log('   - GET /progress/:userId');
console.log('   - POST /progress/:userId/trigger');
console.log('   - DELETE /progress/:userId/reset');

export default router;