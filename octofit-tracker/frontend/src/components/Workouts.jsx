import { useEffect, useState } from 'react';

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState('');
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  const apiBaseUrl = codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
  const workoutsEndpoint = '/api/workouts/';
  const workoutsUrl = `${apiBaseUrl}${workoutsEndpoint}`;

  const normalizeCollection = (payload) => {
    if (Array.isArray(payload)) {
      return payload;
    }

    if (!payload || typeof payload !== 'object') {
      return [];
    }

    if (Array.isArray(payload.results)) {
      return payload.results;
    }

    if (Array.isArray(payload.items)) {
      return payload.items;
    }

    if (Array.isArray(payload.data)) {
      return payload.data;
    }

    if (Array.isArray(payload.rows)) {
      return payload.rows;
    }

    if (Array.isArray(payload.documents)) {
      return payload.documents;
    }

    if (Array.isArray(payload.workouts)) {
      return payload.workouts;
    }

    return [];
  };

  useEffect(() => {
    let active = true;

    const loadWorkouts = async () => {
      try {
        const response = await fetch(workoutsUrl, {
          headers: {
            Accept: 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Unable to load workouts data from the backend.');
        }

        const payload = await response.json();

        if (active) {
          setWorkouts(normalizeCollection(payload));
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load workouts data from the backend.');
        }
      }
    };

    loadWorkouts();

    return () => {
      active = false;
    };
  }, [workoutsUrl]);

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Workouts</h2>
            <p className="text-muted mb-0">Training plans and suggested routines.</p>
          </div>
        </div>
        {error ? (
          <div className="alert alert-danger">{error}</div>
        ) : workouts.length === 0 ? (
          <p className="text-muted mb-0">No workouts available yet.</p>
        ) : (
          <div className="row g-3">
            {workouts.map((workout) => (
              <div key={workout._id || workout.id || workout.name} className="col-md-6">
                <div className="border rounded p-3 h-100">
                  <h3 className="h6 mb-1">{workout.name || 'Workout plan'}</h3>
                  <p className="small text-muted mb-2">{workout.description || 'A tailored training routine.'}</p>
                  <p className="small mb-0">Focus: {workout.focus || workout.type || 'General fitness'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Workouts;
