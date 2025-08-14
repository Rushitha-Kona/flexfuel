  import mongoose from "mongoose";

  const badgeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    desc: { type: String, required: true },
    current: { type: Number, default: 0 },
    total: { type: Number, required: true },
    unlocked: { type: Boolean, default: false },
    icon: { type: String, required: true }
  }, { _id: true });

  const overviewSchema = new mongoose.Schema({
    totalDaysWorkedOut: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    yogaSessions: { type: Number, default: 0 }
  });

  const progressSchema = new mongoose.Schema({
    clerkId: {
      type: String,
      required: true,
      unique: true
    },
    badges: [badgeSchema],
    overview: overviewSchema
  }, { timestamps: true });

  // Pre-save hook to ensure proper badge initialization
  progressSchema.pre('save', function(next) {
    this.badges.forEach(badge => {
      if (badge.current === undefined || badge.current === null) {
        badge.current = 0;
      }
      if (badge.unlocked === undefined || badge.unlocked === null) {
        badge.unlocked = false;
      }
    });
    next();
  });

  const Progress = mongoose.model("Progress", progressSchema);
  export default Progress;