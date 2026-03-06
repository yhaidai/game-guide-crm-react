import React from 'react';
import { Link } from 'react-router-dom';

export default function GameCard({ game }) {
  const slug = game.slug || game.id;
  return (
    <Link to={`/games/${slug}`} className="game-card">
      {game.coverImage && (
        <img src={game.coverImage} alt="" className="game-card-image" />
      )}
      <div className="game-card-content">
        <h3>{game.title}</h3>
        {game.description && <p>{game.description}</p>}
      </div>
    </Link>
  );
}
