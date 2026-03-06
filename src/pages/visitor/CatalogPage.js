import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import GameCard from '../../components/GameCard';

function parseTagParams(searchParams) {
  const tagParam = searchParams.get('tag') || '';
  const tags = tagParam ? tagParam.split(',').map((t) => t.trim()).filter(Boolean) : [];
  const mode = (searchParams.get('mode') || 'or').toLowerCase() === 'and' ? 'and' : 'or';
  return { tags, mode };
}

function matchesTags(guideTags, selectedTags, mode) {
  if (selectedTags.length === 0) return true;
  const tags = guideTags || [];
  if (mode === 'and') {
    return selectedTags.every((t) => tags.includes(t));
  }
  return selectedTags.some((t) => tags.includes(t));
}

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { tags: selectedTags, mode } = parseTagParams(searchParams);
  const { state } = useAppState();
  const allGames = (state.games || []).filter((g) => g.published);
  const publishedGuides = (state.guides || []).filter((g) => g.published);

  const availableTags = useMemo(() => {
    const set = new Set();
    publishedGuides.forEach((g) => (g.tags || []).forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [publishedGuides]);

  const games = useMemo(() => {
    if (selectedTags.length === 0) return allGames;
    const gameIdsMatch = new Set(
      publishedGuides
        .filter((g) => matchesTags(g.tags, selectedTags, mode))
        .map((g) => g.gameId)
    );
    return allGames.filter((g) => gameIdsMatch.has(g.id));
  }, [allGames, publishedGuides, selectedTags, mode]);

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

  return (
    <div className="catalog-page">
      <h1>Game Catalog</h1>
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
      <div className="catalog-grid">
        {games.length === 0 ? (
          <p>
            {selectedTags.length > 0
              ? `No games with guides matching ${mode === 'and' ? 'all' : 'any'} of: ${selectedTags.join(', ')}.`
              : 'No games yet. Add games from the Admin.'}
          </p>
        ) : (
          games.map((game) => <GameCard key={game.id} game={game} />)
        )}
      </div>
    </div>
  );
}
