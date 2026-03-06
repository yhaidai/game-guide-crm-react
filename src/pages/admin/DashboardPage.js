import React from 'react';
import { Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';

export default function DashboardPage() {
  const { state } = useAppState();
  const myGames = (state.games || []).filter(
    (g) => g.createdBy === state.currentAdmin?.id
  );
  const totalGuides = (state.guides || []).filter(
    (g) => myGames.some((game) => game.id === g.gameId)
  ).length;

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <p>Welcome back, {state.currentAdmin?.username}.</p>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
        <div className="admin-card" style={{ flex: 1, textAlign: 'center', minWidth: '120px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: '#4a7fff' }}>{myGames.length}</div>
          <div style={{ fontSize: '0.85rem', color: '#88909c', marginTop: '0.25rem' }}>Games</div>
        </div>
        <div className="admin-card" style={{ flex: 1, textAlign: 'center', minWidth: '120px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: '#47d4a0' }}>{totalGuides}</div>
          <div style={{ fontSize: '0.85rem', color: '#88909c', marginTop: '0.25rem' }}>Guides</div>
        </div>
        <div className="admin-card" style={{ flex: 1, textAlign: 'center', minWidth: '120px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: '#f0a050' }}>{myGames.filter(g => !g.published).length}</div>
          <div style={{ fontSize: '0.85rem', color: '#88909c', marginTop: '0.25rem' }}>Draft Games</div>
        </div>
      </div>

      <div className="admin-card" style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', margin: '0 0 1rem', color: '#c0c8d4' }}>Your games</h2>
        {myGames.length === 0 ? (
          <p style={{ color: '#666' }}>No games yet. Create your first one below.</p>
        ) : (
          <ul className="admin-game-list">
            {myGames.map((game) => (
              <li key={game.id}>
                <span className={`publish-badge ${game.published ? 'published' : 'draft'}`}>
                  {game.published ? 'Published' : 'Draft'}
                </span>
                <Link to={`/admin/games/${game.id}/edit`}>{game.title}</Link>
                <span style={{ color: '#444' }}>|</span>
                <Link to={`/admin/games/${game.id}/guides`}>Manage guides</Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
        <Link to="/admin/games/new" className="admin-btn primary">Add game</Link>
        <Link to="/admin/games" className="admin-btn secondary">View all games</Link>
      </div>
    </div>
  );
}
