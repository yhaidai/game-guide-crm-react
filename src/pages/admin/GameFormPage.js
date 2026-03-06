import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { actions } from '../../context/AppStateContext';
import slugify from '../../utils/slugify';

export default function GameFormPage() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useAppState();
  const isNew = !gameId || gameId === 'new';
  const game = !isNew ? (state.games || []).find((g) => g.id === gameId) : null;

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [description, setDescription] = useState('');
  const [published, setPublished] = useState(false);

  useEffect(() => {
    if (game) {
      setTitle(game.title || '');
      setSlug(game.slug || slugify(game.title) || '');
      setDescription(game.description || '');
      setPublished(!!game.published);
      setSlugTouched(true);
    } else if (isNew) {
      setTitle('');
      setSlug('');
      setSlugTouched(false);
      setDescription('');
      setPublished(false);
    }
  }, [game, isNew]);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!slugTouched) setSlug(slugify(newTitle));
  };

  const handleSlugChange = (e) => {
    setSlugTouched(true);
    setSlug(e.target.value);
  };

  if (!isNew && !game) {
    return (
      <div className="admin-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p>Game not found.</p>
        <Link to="/admin/games" className="admin-btn secondary">Back to games</Link>
      </div>
    );
  }

  if (!isNew && game.createdBy !== state.currentAdmin?.id) {
    return (
      <div className="admin-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p>You can only edit games you created.</p>
        <Link to="/admin/games" className="admin-btn secondary">Back to games</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isNew) {
      dispatch(actions.addGame({ title, slug: slug || slugify(title), description, published }));
      navigate('/admin/games');
    } else {
      dispatch(actions.updateGame(gameId, { title, slug: slug || slugify(title), description, published }));
      navigate('/admin/games');
    }
  };

  return (
    <div className="game-form-page">
      <h1>{isNew ? 'Add game' : 'Edit game'}</h1>
      <p><Link to="/admin/games">← Back to games</Link></p>
      <div className="admin-card">
        <form onSubmit={handleSubmit} className="admin-form">
          <div>
            <label htmlFor="game-title">Title</label>
            <input
              id="game-title"
              value={title}
              onChange={handleTitleChange}
              required
              placeholder="e.g. Dark Souls III"
            />
          </div>
          <div>
            <label htmlFor="game-slug">Slug (URL)</label>
            <input
              id="game-slug"
              value={slug}
              onChange={handleSlugChange}
              placeholder="e.g. dark-souls-iii"
            />
          </div>
          <div>
            <label htmlFor="game-desc">Description</label>
            <textarea
              id="game-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="A brief description of the game..."
            />
          </div>
          <div className="publish-toggle-row">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <span className="toggle-text">{published ? 'Published' : 'Draft'}</span>
            </label>
          </div>
          <button type="submit">{isNew ? 'Create game' : 'Save changes'}</button>
        </form>
      </div>
    </div>
  );
}
