import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { actions } from '../../context/AppStateContext';

export default function GuidesListPage() {
  const { gameId } = useParams();
  const { state, dispatch } = useAppState();
  const game = (state.games || []).find((g) => g.id === gameId);
  const guides = (state.guides || [])
    .filter((g) => g.gameId === gameId)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  if (!game) {
    return (
      <div className="admin-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p>Game not found.</p>
        <Link to="/admin/games" className="admin-btn secondary">Back to games</Link>
      </div>
    );
  }

  if (game.createdBy !== state.currentAdmin?.id) {
    return (
      <div className="admin-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p>You can only manage guides for games you created.</p>
        <Link to="/admin/games" className="admin-btn secondary">Back to games</Link>
      </div>
    );
  }

  const handleDelete = (guideId) => {
    if (window.confirm('Delete this guide?')) dispatch(actions.deleteGuide(guideId));
  };

  return (
    <div className="guides-list-page">
      <h1>Guides: {game.title}</h1>
      <p>
        <Link to="/admin/games">← Games</Link>
      </p>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <Link to={`/admin/games/${gameId}/guides/new`} className="admin-btn primary">Add guide</Link>
      </div>

      {guides.length === 0 ? (
        <div className="admin-card" style={{ textAlign: 'center', padding: '3rem 2rem', color: '#666' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>No guides for this game yet</p>
          <Link to={`/admin/games/${gameId}/guides/new`} className="admin-btn primary">Create your first guide</Link>
        </div>
      ) : (
        <ul className="admin-guide-list">
          {guides.map((guide) => (
            <li key={guide.id}>
              <span className={`publish-badge ${guide.published ? 'published' : 'draft'}`}>
                {guide.published ? 'Published' : 'Draft'}
              </span>
              <Link to={`/admin/games/${gameId}/guides/${guide.id}/edit`} style={{ flex: 1 }}>{guide.title}</Link>
              <button
                type="button"
                className={`btn-link ${guide.published ? 'unpublish' : 'publish'}`}
                onClick={() => dispatch(actions.toggleGuidePublished(guide.id))}
              >
                {guide.published ? 'Unpublish' : 'Publish'}
              </button>
              <button type="button" className="btn-link danger" onClick={() => handleDelete(guide.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
