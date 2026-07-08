import { useEffect, useState } from 'react';

function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const usersEndpoint = '/api/users/';
  const usersUrl = import.meta.env.VITE_CODESPACE_NAME?.trim()
    ? `https://${import.meta.env.VITE_CODESPACE_NAME.trim()}-8000.app.github.dev${usersEndpoint}`
    : `http://localhost:8000${usersEndpoint}`;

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

    if (Array.isArray(payload.users)) {
      return payload.users;
    }

    return [];
  };

  useEffect(() => {
    let active = true;

    const loadUsers = async () => {
      try {
        const response = await fetch(usersUrl, {
          headers: {
            Accept: 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Unable to load users data from the backend.');
        }

        const payload = await response.json();

        if (active) {
          setUsers(normalizeCollection(payload));
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load users data from the backend.');
        }
      }
    };

    loadUsers();

    return () => {
      active = false;
    };
  }, [usersUrl]);

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Users</h2>
            <p className="text-muted mb-0">Community members and their fitness profiles.</p>
          </div>
        </div>
        {error ? (
          <div className="alert alert-danger">{error}</div>
        ) : users.length === 0 ? (
          <p className="text-muted mb-0">No users found yet.</p>
        ) : (
          <div className="row g-3">
            {users.map((user) => (
              <div key={user._id || user.id || user.email} className="col-md-6 col-xl-4">
                <div className="border rounded p-3 h-100">
                  <h3 className="h6 mb-1">{user.name || user.username || 'Anonymous user'}</h3>
                  <p className="text-muted small mb-2">{user.email || 'No email available'}</p>
                  <p className="small mb-0">{user.goal || 'Tracking progress'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Users;
