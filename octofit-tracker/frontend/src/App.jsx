import './App.css'

function App() {
  return (
    <main className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-4 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            Monitor workouts, join teams, and compete on a modern fitness leaderboard.
          </p>
          <div className="d-flex gap-3">
            <a className="btn btn-primary btn-lg" href="http://localhost:8000/api/health">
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
  )
}

export default App
