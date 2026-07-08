import { NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import './App.css';

const navItems = [
  { to: '/', label: 'Overview' },
  { to: '/users', label: 'Users' },
  { to: '/teams', label: 'Teams' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/workouts', label: 'Workouts' },
];

function Home() {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  const apiBase = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev/api/health`
    : 'http://localhost:8000/api/health';

  return (
    <main className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-4 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            Monitor workouts, join teams, and compete on a modern fitness leaderboard.
          </p>
          <p className="text-muted">
            Set <code>VITE_CODESPACE_NAME</code> in <code>.env.local</code> (for example, <code>VITE_CODESPACE_NAME=my-codespace</code>) to target the GitHub Codespaces API. Without it, the app falls back to localhost.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <a className="btn btn-primary btn-lg" href={apiBase}>
              Check API
            </a>
            <a className="btn btn-outline-secondary btn-lg" href="https://vite.dev/">
              Vite docs
            </a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h2 className="h4">Ready to train?</h2>
              <p className="text-muted mb-0">
                This React 19 + Vite frontend is now connected to the OctoFit backend setup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <NavLink className="navbar-brand fw-semibold" to="/">
            OctoFit
          </NavLink>
          <div className="navbar-nav ms-auto">
            {navItems.map((item) => (
              <NavLink key={item.to} className="nav-link" to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </>
  );
}

export default App;
