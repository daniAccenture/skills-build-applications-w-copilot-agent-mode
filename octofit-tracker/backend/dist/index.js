"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
const buildApiUrl = (path) => `${baseUrl}${path}`;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-backend', apiUrl: baseUrl });
});
app.get(['/api/users', '/api/users/'], (_req, res) => {
    res.json({
        apiUrl: buildApiUrl('/api/users/'),
        users: [
            { id: 1, name: 'Ada Lovelace', email: 'ada@example.com' },
            { id: 2, name: 'Grace Hopper', email: 'grace@example.com' },
        ],
    });
});
app.get(['/api/teams', '/api/teams/'], (_req, res) => {
    res.json({
        apiUrl: buildApiUrl('/api/teams/'),
        teams: [
            { id: 1, name: 'Code Crushers', members: 4 },
            { id: 2, name: 'River Runners', members: 3 },
        ],
    });
});
app.get(['/api/activities', '/api/activities/'], (_req, res) => {
    res.json({
        apiUrl: buildApiUrl('/api/activities/'),
        activities: [
            { id: 1, type: 'run', duration: '30m', calories: 320 },
            { id: 2, type: 'strength', duration: '45m', calories: 240 },
        ],
    });
});
app.get(['/api/leaderboard', '/api/leaderboard/'], (_req, res) => {
    res.json({
        apiUrl: buildApiUrl('/api/leaderboard/'),
        leaderboard: [
            { rank: 1, name: 'Ada', score: 980 },
            { rank: 2, name: 'Grace', score: 940 },
        ],
    });
});
app.get(['/api/workouts', '/api/workouts/'], (_req, res) => {
    res.json({
        apiUrl: buildApiUrl('/api/workouts/'),
        workouts: [
            { id: 1, name: 'Morning Mobility', difficulty: 'easy' },
            { id: 2, name: 'HIIT Circuit', difficulty: 'hard' },
        ],
    });
});
app.listen(port, () => {
    console.log(`OctoFit backend listening on port ${port}`);
    console.log(`API base URL: ${baseUrl}`);
});
