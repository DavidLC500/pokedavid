import { memo } from 'react';
import { useFavorites } from '../context/FavoritesContext';

function FavoriteButton({ pokemon }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);

  return (
    <button
      className={`favorite-btn ${favorite ? 'active' : ''}`}
      onClick={() => toggleFavorite(pokemon)}
      aria-label="Marcar como favorito"
    >
      {favorite ? '★' : '☆'}
    </button>
  );
}

export default memo(FavoriteButton);
