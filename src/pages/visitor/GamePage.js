import React, { useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';

function parseTagParams(searchParams) {
  const tagParam = searchParams.get('tag') || '';
  const tags = tagParam ? tagParam.split(',').map((t) => t.trim()).filter(Boolean) : [];
  const mode = (searchParams.get('mode') || 'or').toLowerCase() === 'and' ? 'and' : 'or';
  return { tags, mode };
}

function matchesTags(itemTags, selectedTags, mode) {
  if (selectedTags.length === 0) return true;
  const guideTags = itemTags || [];
  if (mode === 'and') {
    return selectedTags.every((t) => guideTags.includes(t));
  }
  return selectedTags.some((t) => guideTags.includes(t));
}

export default function GamePage() {
  const { gameSlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { tags: selectedTags, mode } = parseTagParams(searchParams);
  const { state } = useAppState();
  const game = (state.games || []).find((g) => (g.slug === gameSlug || g.id === gameSlug) && g.published);
  const allGuides = (state.guides || []).filter((g) => g.gameId === game?.id && g.published).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const availableTags = useMemo(() => {
    const set = new Set();
    allGuides.forEach((g) => {
      (g.tags || []).forEach((t) => set.add(t));
    });
    return Array.from(set).sort();
  }, [allGuides]);

  const guides = useMemo(() => {
    return allGuides.filter((g) => matchesTags(g.tags, selectedTags, mode));
  }, [allGuides, selectedTags, mode]);

  const toggleTag = (tag) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag].sort();
    const nextParams = new URLSearchParams(searchParams);
    if (next.length === 0) {
      nextParams.delete('tag');
      nextParams.delete('mode');
    } else {
      nextParams.set('tag', next.join(','));
      nextParams.set('mode', mode);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const setMode = (newMode) => {
    if (selectedTags.length < 2) return;
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('mode', newMode);
    setSearchParams(nextParams, { replace: true });
  };

  const clearTags = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('tag');
    nextParams.delete('mode');
    setSearchParams(nextParams, { replace: true });
  };

  if (!game) {
    return (
      <div className="game-page">
        <p>Game not found.</p>
        <Link to="/">Back to catalog</Link>
      </div>
    );
  }

  return (
    <div className="game-page">
      <Link to="/">← Back to catalog</Link>
      <h1>{game.title}</h1>
      {game.description && <p className="game-description">{game.description}</p>}
      <section className="guides-section">
        <h2>Guides</h2>
        {availableTags.length > 0 && (
          <div className="tag-filters-wrap">
            <div className="tag-filters" role="group" aria-label="Filter by tag">
              <button
                type="button"
                className={`tag-filter-pill ${selectedTags.length === 0 ? 'active' : ''}`}
                onClick={clearTags}
              >
                All
              </button>
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`tag-filter-pill ${selectedTags.includes(tag) ? 'active' : ''}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            {selectedTags.length >= 2 && (
              <div className="tag-mode-toggle" role="group" aria-label="Match mode">
                <button
                  type="button"
                  className={`tag-mode-btn ${mode === 'or' ? 'active' : ''}`}
                  onClick={() => setMode('or')}
                >
                  Any (OR)
                </button>
                <button
                  type="button"
                  className={`tag-mode-btn ${mode === 'and' ? 'active' : ''}`}
                  onClick={() => setMode('and')}
                >
                  All (AND)
                </button>
              </div>
            )}
          </div>
        )}
        {guides.length === 0 ? (
          <p>
            {selectedTags.length > 0
              ? `No guides match ${mode === 'and' ? 'all' : 'any'} of: ${selectedTags.join(', ')}.`
              : 'No guides for this game yet.'}
          </p>
        ) : (
          <ul className="guide-list">
            {guides.map((guide) => {
              const authorAdmin = (state.admins || []).find((a) => a.id === guide.createdBy);
              return (
                <li key={guide.id}>
                  <Link to={`/games/${game.slug || game.id}/guides/${guide.slug || guide.id}`}>
                    <div className="guide-list-title">{guide.title}</div>
                    {(guide.author || authorAdmin) && (
                      <div className="guide-author-byline guide-author-byline-sm">
                        {authorAdmin?.profilePicture && (
                          <img
                            src={authorAdmin.profilePicture}
                            alt={authorAdmin.displayName || authorAdmin.username}
                            className="guide-author-avatar-sm"
                          />
                        )}
                        <span className="guide-author-label">
                          by {authorAdmin?.displayName || guide.author}
                        </span>
                      </div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
