import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import BlockRenderer from '../../components/BlockRenderer';

export default function GuidePage() {
  const { gameSlug, guideSlug } = useParams();
  const { state } = useAppState();
  const game = (state.games || []).find((g) => (g.slug === gameSlug || g.id === gameSlug) && g.published);
  const guide = (state.guides || []).find(
    (g) => g.gameId === game?.id && (g.slug === guideSlug || g.id === guideSlug) && g.published
  );

  if (!game || !guide) {
    return (
      <div className="guide-page">
        <p>Guide not found.</p>
        <Link to={game ? `/games/${game.slug || game.id}` : '/'}>
          {game ? 'Back to game' : 'Back to catalog'}
        </Link>
      </div>
    );
  }

  const gamePath = `/games/${game.slug || game.id}`;

  const guideTags = Array.isArray(guide.tags) ? guide.tags : [];
  const authorAdmin = (state.admins || []).find((a) => a.id === guide.createdBy);

  return (
    <div className="guide-page">
      <Link to={gamePath}>← Back to {game.title}</Link>
      <h1>{guide.title}</h1>
      {(guide.author || authorAdmin || guideTags.length > 0) && (
        <div className="guide-meta-labels">
          {(guide.author || authorAdmin) && (
            <div className="guide-author-byline">
              {authorAdmin?.profilePicture && (
                <img
                  src={authorAdmin.profilePicture}
                  alt={guide.author || authorAdmin.displayName || authorAdmin.username}
                  className="guide-author-avatar"
                />
              )}
              <span className="guide-author-label">
                by {authorAdmin?.displayName || guide.author}
              </span>
            </div>
          )}
          {guideTags.length > 0 && (
            <ul className="guide-tags" aria-label="Tags">
              {guideTags.map((tag) => (
                <li key={tag}>
                  <Link to={`/?tag=${encodeURIComponent(tag)}`} className="guide-tag">{tag}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <BlockRenderer blocks={guide.blocks || []} pageBackgroundColor={guide.pageBackgroundColor} />
    </div>
  );
}
