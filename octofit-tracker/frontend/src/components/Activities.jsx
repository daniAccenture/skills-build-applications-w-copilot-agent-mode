import { useEffect, useState } from 'react';

function Activities() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState('');
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  const apiBaseUrl = codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
  const activitiesEndpoint = '/api/activities/';
  const activitiesUrl = `${apiBaseUrl}${activitiesEndpoint}`;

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

    if (Array.isArray(payload.activities)) {
      return payload.activities;
    }

    return [];
  };

  useEffect(() => {
    let active = true;

    const loadActivities = async () => {
      try {
        const response = await fetch(activitiesUrl, {
          headers: {
            Accept: 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Unable to load activities data from the backend.');
        }

        const payload = await response.json();

        if (active) {
          setActivities(normalizeCollection(payload));
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load activities data from the backend.');
        }
      }
    };

    loadActivities();

    return () => {
      active = false;
    };
  }, [activitiesUrl]);

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Activities</h2>
            <p className="text-muted mb-0">Recent workouts and progress updates from the community.</p>
          </div>
        </div>
        {error ? (
          <div className="alert alert-danger">{error}</div>
        ) : activities.length === 0 ? (
          <p className="text-muted mb-0">No activities recorded yet.</p>
        ) : (
          <div className="list-group">
            {activities.map((activity) => (
              <div key={activity._id || activity.id || activity.type} className="list-group-item">
                <div className="d-flex justify-content-between align-items-start gap-3">
                  <div>
                    <h3 className="h6 mb-1">{activity.type || 'Activity'}</h3>
                    <p className="small text-muted mb-0">{activity.description || 'A recent move toward better fitness.'}</p>
                  </div>
                  <span className="badge text-bg-primary">{activity.duration || activity.minutes || '—'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Activities;
