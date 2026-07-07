import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User } from './models/user';
import { Team } from './models/team';
import { Activity } from './models/activity';
import { LeaderboardEntry } from './models/leaderboard';
import { Workout } from './models/workout';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
const buildApiUrl = (path: string) => `${baseUrl}${path}`;

app.use(cors());
app.use(express.json());

const connectToDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(connectionString);
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'octofit-backend', apiUrl: baseUrl });
});

app.get(['/api/users', '/api/users/'], async (_req, res) => {
  await connectToDatabase();
  const users = await User.find({}).lean();
  res.json({
    apiUrl: buildApiUrl('/api/users/'),
    users,
  });
});

app.get(['/api/teams', '/api/teams/'], async (_req, res) => {
  await connectToDatabase();
  const teams = await Team.find({}).lean();
  res.json({
    apiUrl: buildApiUrl('/api/teams/'),
    teams,
  });
});

app.get(['/api/activities', '/api/activities/'], async (_req, res) => {
  await connectToDatabase();
  const activities = await Activity.find({}).lean();
  res.json({
    apiUrl: buildApiUrl('/api/activities/'),
    activities,
  });
});

app.get(['/api/leaderboard', '/api/leaderboard/'], async (_req, res) => {
  await connectToDatabase();
  const leaderboard = await LeaderboardEntry.find({}).sort({ score: -1 }).lean();
  res.json({
    apiUrl: buildApiUrl('/api/leaderboard/'),
    leaderboard,
  });
});

app.get(['/api/workouts', '/api/workouts/'], async (_req, res) => {
  await connectToDatabase();
  const workouts = await Workout.find({}).lean();
  res.json({
    apiUrl: buildApiUrl('/api/workouts/'),
    workouts,
  });
});

const startServer = async () => {
  await connectToDatabase();
  app.listen(port, () => {
    console.log(`OctoFit backend listening on port ${port}`);
    console.log(`API base URL: ${baseUrl}`);
  });
};

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to start server', error);
    process.exit(1);
  });
}

export { app, startServer };
