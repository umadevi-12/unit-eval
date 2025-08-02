import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function RecipeCard({ recipe }) {
  const [favorite, setFavorite] = useState(() => {
    const stored = JSON.parse(localStorage.getItem('favorites')) || {};
    return stored[recipe.id] || false;
  });

  const toggleFavorite = () => {
    const updated = { ...JSON.parse(localStorage.getItem('favorites')) || {} };
    updated[recipe.id] = !favorite;
    localStorage.setItem('favorites', JSON.stringify(updated));
    setFavorite(!favorite);
  };

  return (
    <div className="card">
      <img src={recipe.image} alt={recipe.name} />
      <h3>{recipe.name}</h3>
      <p>{recipe.cuisine}</p>
      <button onClick={toggleFavorite}>
      </button>
      <Link to={`/recipe/${recipe.id}`}>View Details</Link>
    </div>
  );
}

export default RecipeCard;
