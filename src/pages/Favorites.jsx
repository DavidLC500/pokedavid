import { useFavorites } from '../context/FavoritesContext';
import PokemonCard from '../components/PokemonCard';

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section className="favorites-page">
      <h2>Tus favoritos</h2>
      {favorites.length === 0 ? (
        <p>Todavía no has marcado ningún Pokémon como favorito.</p>
      ) : (
        <div className="pokemon-grid">
          {favorites.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;
