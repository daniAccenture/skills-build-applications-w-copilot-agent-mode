import { useEffect, useState } from 'react';

function Teams() {
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState('');
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  const apiBaseUrl = codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
  const teamsEndpoint = '/api/teams/';
  const teamsUrl = `${apiBaseUrl}${teamsEndpoint}`;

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

    if (Array.isArray(payload.teams)) {
      return payload.teams;
    }

    return [];
  };

  useEffect(() => {
    let active = true;

    const loadTeams = async () => {
      try {
        const response = await fetch(teamsUrl, {
          headers: {
            Accept: 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Unable to load teams data from the backend.');
        }

        const payload = await response.json();

        if (active) {
          setTeams(normalizeCollection(payload));
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load teams data from the backend.');
        }
      }
    };

    loadTeams();

    return () => {
      active = false;
    };
  }, [teamsUrl]);

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Teams</h2>
            <p className="text-muted mb-0">Collaborative groups pushing one another forward.</p>
          </div>
        </div>
        {error ? (
          <div className="alert alert-danger">{error}</div>
        ) : teams.length === 0 ? (
          <p className="text-muted mb-0">No teams available right now.</p>
        ) : (
          <div className="row g-3">
            {teams.map((team) => (
              <div key={team._id || team.id || team.name} className="col-md-6">
                <div className="border rounded p-3 h-100">
                  <h3 className="h6 mb-1">{team.name || 'Unnamed team'}</h3>
                  <p className="text-muted small mb-2">{team.description || 'A dedicated fitness team.'}</p>
                  <p className="small mb-0">Members: {team.members?.length || 0}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Teams;
