import mongoose from 'mongoose';
import { User } from '../models/user';
import { Team } from '../models/team';
import { Activity } from '../models/activity';
import { LeaderboardEntry } from '../models/leaderboard';
import { Workout } from '../models/workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        fitnessGoal: 'Run a half marathon',
        experienceLevel: 'Advanced',
      },
      {
        name: 'Grace Hopper',
        email: 'grace@example.com',
        fitnessGoal: 'Build strength',
        experienceLevel: 'Intermediate',
      },
      {
        name: 'Katherine Johnson',
        email: 'katherine@example.com',
        fitnessGoal: 'Improve mobility',
        experienceLevel: 'Beginner',
      },
    ]);

    await Team.insertMany([
      {
        name: 'Code Crushers',
        description: 'A team focused on running and recovery',
        members: users.slice(0, 2).map((user) => user.id.toString()),
        focus: 'Endurance',
      },
      {
        name: 'Velocity Vets',
        description: 'Strength and mobility training group',
        members: [users[2].id.toString()],
        focus: 'Strength',
      },
    ]);

    await Activity.insertMany([
      {
        userId: users[0].id.toString(),
        type: 'run',
        durationMinutes: 35,
        caloriesBurned: 320,
        date: new Date('2026-07-01T06:30:00Z'),
      },
      {
        userId: users[1].id.toString(),
        type: 'strength',
        durationMinutes: 45,
        caloriesBurned: 280,
        date: new Date('2026-07-02T18:00:00Z'),
      },
      {
        userId: users[2].id.toString(),
        type: 'mobility',
        durationMinutes: 25,
        caloriesBurned: 120,
        date: new Date('2026-07-03T07:40:00Z'),
      },
    ]);

    await LeaderboardEntry.insertMany([
      { userId: users[0].id.toString(), name: 'Ada Lovelace', score: 980, streak: 7 },
      { userId: users[1].id.toString(), name: 'Grace Hopper', score: 945, streak: 4 },
      { userId: users[2].id.toString(), name: 'Katherine Johnson', score: 900, streak: 3 },
    ]);

    await Workout.insertMany([
      {
        name: 'Morning Mobility Flow',
        category: 'mobility',
        durationMinutes: 20,
        difficulty: 'easy',
        focus: 'mobility',
      },
      {
        name: 'Tempo Run Intervals',
        category: 'cardio',
        durationMinutes: 30,
        difficulty: 'moderate',
        focus: 'endurance',
      },
      {
        name: 'Full Body Strength',
        category: 'strength',
        durationMinutes: 45,
        difficulty: 'hard',
        focus: 'strength',
      },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
