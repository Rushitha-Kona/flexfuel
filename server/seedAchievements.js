import Progress from "./models/progressModel.js";

const defaultBadges = [
  {
    title: "5-Day Streak",
    desc: "Complete workouts for 5 consecutive days",
    current: 0,
    total: 5,
    unlocked: false,
    icon: "FaRocket"
  },
  {
    title: "10-Day Streak",
    desc: "Complete workouts for 10 consecutive days",
    current: 0, // Fixed: was 'progress'
    total: 10,
    unlocked: false,
    icon: "FaFire"
  },
  {
    title: "15-Day Streak",
    desc: "Complete workouts for 15 consecutive days",
    current: 0, // Fixed: was 'progress'
    total: 15,
    unlocked: false,
    icon: "FaFire"
  },
  {
    title: "30-Day Streak",
    desc: "Complete workouts for 30 consecutive days",
    current: 0, // Fixed: was 'progress'
    total: 30,
    unlocked: false,
    icon: "FaFire"
  },
  {
    title: "First Workout",
    desc: "Complete your very first workout",
    current: 0, // Fixed: was 'progress'
    total: 1,
    unlocked: false,
    icon: "FaRocket"
  },
  {
    title: "10 Workouts",
    desc: "Complete 10 total workouts",
    current: 0, // Fixed: was 'progress'
    total: 10,
    unlocked: false,
    icon: "FaDumbbell"
  },
  {
    title: "25 Workouts",
    desc: "Complete 25 total workouts",
    current: 0, // Fixed: was 'progress'
    total: 25,
    unlocked: false,
    icon: "FaBullseye"
  },
  {
    title: "Yoga Beginner",
    desc: "Complete 5 yoga sessions",
    current: 0, // Fixed: was 'progress'
    total: 5,
    unlocked: false,
    icon: "FaHeart"
  },
  {
    title: "Mindful Master",
    desc: "Complete 7 consecutive days of yoga",
    current: 0, // Fixed: was 'progress'
    total: 7,
    unlocked: false,
    icon: "FaStar"
  },
  {
    title: "Weekend Warrior",
    desc: "Complete workouts on both weekend days",
    current: 0, // Fixed: was 'progress'
    total: 2,
    unlocked: false,
    icon: "FaCalendarAlt"
  }
];

const defaultOverview = {
  totalDaysWorkedOut: 0,
  currentStreak: 0,
  yogaSessions: 0
};

export const createDefaultProgress = async (clerkId) => {
  try {
    console.log(`🌱 Creating default progress for user: ${clerkId}`);
    
    const newProgress = new Progress({
      clerkId: clerkId,
      badges: defaultBadges,
      overview: defaultOverview
    });

    const savedProgress = await newProgress.save();
    console.log(`✅ Default progress created for user: ${clerkId} with ${savedProgress.badges.length} badges`);
    return savedProgress;
  } catch (error) {
    console.error(`❌ Error creating default progress for user ${clerkId}:`, error);
    throw error;
  }
};

export const seedDB = async () => {
  try {
    console.log('🌱 Seeding database...');
    
    // Check if we already have any progress documents
    const existingCount = await Progress.countDocuments();
    console.log(`📊 Found ${existingCount} existing progress documents`);
    
    if (existingCount === 0) {
      console.log('🔧 No existing progress found, database is ready for user-specific progress creation');
    } else {
      console.log('✅ Database already has progress data');
    }
    
    console.log('✅ Database seed check completed');
  } catch (error) {
    console.error('❌ Error during database seeding:', error);
    throw error;
  }
};