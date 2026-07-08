import { useEffect, useState } from 'react';

function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  const apiBaseUrl = codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
  const leaderboardEndpoint = '/api/leaderboard/';
  const leaderboardUrl = `${apiBaseUrl}${leaderboardEndpoint}`;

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

    if (Array.isArray(payload.leaderboard)) {
      return payload.leaderboard;
    }

    return [];
  };

  useEffect(() => {
    let active = true;

    const loadLeaderboard = async () => {
      try {
        const response = await fetch(leaderboardUrl, {
          headers: {
            Accept: 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Unable to load leaderboard data from the backend.');
        }

        const payload = await response.json();

        if (active) {
          setEntries(normalizeCollection(payload));
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load leaderboard data from the backend.');
        }
      }
    };

    loadLeaderboard();

    return () => {
      active = false;
    };
  }, [leaderboardUrl]);

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Leaderboard</h2>
            <p className="text-muted mb-0">Ranked performance across the OctoFit community.</p>
          </div>
        </div>
        {error ? (
          <div className="alert alert-danger">{error}</div>
        ) : entries.length === 0 ? (
          <p className="text-muted mb-0">No leaderboard entries yet.</p>
        ) : (
          <div className="list-group">
            {entries.map((entry, index) => (
              <div key={entry._id || entry.id || `${entry.name}-${index}`} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <div className="fw-semibold">#{index + 1} {entry.name || entry.user || 'Participant'}</div>
                  <div className="small text-muted">{entry.team || entry.category || 'Fitness challenge'}</div>
                </div>
                <span className="badge text-bg-success">{entry.score || entry.points || 0}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Leaderboard;
