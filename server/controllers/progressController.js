import Progress from "../models/progressModel.js";
import { createDefaultProgress } from "../seedAchievements.js";

export const getUserProgress = async (req, res) => {
  try {
    const { userId } = req.params;
    
    console.log('📊 getUserProgress called with userId:', userId);
    
    if (!userId) {
      console.log('❌ No userId provided');
      return res.status(400).json({ message: "User ID is required" });
    }

    let progress = await Progress.findOne({ clerkId: userId });
    
    // If no progress exists, create default progress for the user
    if (!progress) {
      console.log(`🔧 No progress found for user ${userId}, creating default...`);
      progress = await createDefaultProgress(userId);
      console.log(`✅ Created default progress for user ${userId} with ${progress.badges.length} badges`);
    } else {
      console.log(`✅ Found existing progress for user ${userId} with ${progress.badges.length} badges`);
    }

    // Log the raw progress data
    console.log('📋 Raw progress badges:', progress.badges.map(b => ({ title: b.title, current: b.current, total: b.total })));

    // Ensure all badges have the required fields and are properly structured
    const processedBadges = progress.badges.map(badge => {
      const processed = {
        _id: badge._id,
        title: badge.title,
        desc: badge.desc,
        current: badge.current || 0,
        total: badge.total,
        unlocked: badge.unlocked || false,
        icon: badge.icon
      };
      console.log(`🏷️  Processing badge: ${processed.title} (${processed.current}/${processed.total})`);
      return processed;
    });

    const response = {
      badges: processedBadges,
      overview: progress.overview || {
        totalDaysWorkedOut: 0,
        currentStreak: 0,
        yogaSessions: 0
      }
    };

    console.log(`📊 Sending response with ${processedBadges.length} badges`);
    console.log('📊 Response badges preview:', processedBadges.map(b => b.title));
    res.json(response);
  } catch (err) {
    console.error("❌ Error fetching progress:", err);
    res.status(500).json({
      message: "Internal server error",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

export const triggerAchievement = async (req, res) => {
  try {
    const { userId } = req.params;
    const { achievementTitle, increment = 1 } = req.body;

    console.log('🎯 triggerAchievement called:', { userId, achievementTitle, increment });

    if (!userId || !achievementTitle) {
      return res.status(400).json({
        message: "User ID and achievement title are required"
      });
    }

    let progress = await Progress.findOne({ clerkId: userId });
    
    if (!progress) {
      console.log(`🔧 Creating default progress for user ${userId}`);
      progress = await createDefaultProgress(userId);
    }

    // Find badge by title
    const badge = progress.badges.find(b => b.title === achievementTitle);
    
    if (!badge) {
      console.log(`❌ Achievement "${achievementTitle}" not found`);
      return res.status(404).json({ message: "Achievement not found" });
    }

    // Update progress
    const wasUnlocked = badge.unlocked;
    badge.current = Math.min(badge.current + increment, badge.total);
    badge.unlocked = badge.current >= badge.total;

    await progress.save();
    
    const justUnlocked = badge.unlocked && !wasUnlocked;
    console.log(`✅ Updated achievement "${achievementTitle}": ${badge.current}/${badge.total}${justUnlocked ? ' - UNLOCKED!' : ''}`);

    res.json({
      message: justUnlocked ? "Achievement unlocked!" : "Progress updated",
      badge: {
        title: badge.title,
        current: badge.current,
        total: badge.total,
        unlocked: badge.unlocked,
        justUnlocked
      }
    });
  } catch (err) {
    console.error("❌ Error triggering achievement:", err);
    res.status(500).json({
      message: "Internal server error",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

export const resetUserProgress = async (req, res) => {
  try {
    const { userId } = req.params;
    
    console.log('🔄 resetUserProgress called for userId:', userId);
    console.log('🔄 Full request URL:', req.originalUrl);

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    await Progress.deleteOne({ clerkId: userId });
    const newProgress = await createDefaultProgress(userId);
    
    console.log(`✅ Reset progress for user ${userId} with ${newProgress.badges.length} badges`);

    res.json({
      message: "User progress reset successfully",
      progress: {
        badges: newProgress.badges,
        overview: newProgress.overview
      }
    });
  } catch (err) {
    console.error("❌ Error resetting progress:", err);
    res.status(500).json({
      message: "Internal server error",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};