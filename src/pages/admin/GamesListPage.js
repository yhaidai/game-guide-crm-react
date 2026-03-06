import React from 'react';
import { Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { actions } from '../../context/AppStateContext';

export default function GamesListPage() {
  const { state, dispatch } = useAppState();
  const myGames = (state.games || []).filter(
    (g) => g.createdBy === state.currentAdmin?.id
  );

  const handleDelete = (gameId) => {
    if (window.confirm('Delete this game and all its guides?')) dispatch(actions.deleteGame(gameId));
  };

  return (
    <div className="games-list-page">
      <h1>Games</h1>
      <p>
        <Link to="/admin">← Dashboard</Link>
      </p>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <Link to="/admin/games/new" className="admin-btn primary">Add game</Link>
      </div>

      {myGames.length === 0 ? (
        <div className="admin-card" style={{ textAlign: 'center', padding: '3rem 2rem', color: '#666' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>No games yet</p>
          <Link to="/admin/games/new" className="admin-btn primary">Create your first game</Link>
        </div>
      ) : (
        <ul className="admin-game-list">
          {myGames.map((game) => (
            <li key={game.id}>
              <span className={`publish-badge ${game.published ? 'published' : 'draft'}`}>
                {game.published ? 'Published' : 'Draft'}
              </span>
              <Link to={`/admin/games/${game.id}/edit`} style={{ flex: 1 }}>{game.title}</Link>
              <button
                type="button"
                className={`btn-link ${game.published ? 'unpublish' : 'publish'}`}
                onClick={() => dispatch(actions.toggleGamePublished(game.id))}
              >
                {game.published ? 'Unpublish' : 'Publish'}
              </button>
              <Link to={`/admin/games/${game.id}/guides`} className="btn-link">Guides</Link>
              <button type="button" className="btn-link danger" onClick={() => handleDelete(game.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
