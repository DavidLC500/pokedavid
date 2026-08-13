import { memo } from 'react';
import { Link } from 'react-router-dom';
import TypeBadge from './TypeBadge';
import FavoriteButton from './FavoriteButton';

function PokemonCard({ pokemon }) {
  return (
    <div className="pokemon-card">
      <FavoriteButton pokemon={pokemon} />
      <Link to={`/pokemon/${pokemon.name}`} className="pokemon-card-link">
        <img src={pokemon.image} alt={pokemon.name} loading="lazy" />
        <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
        <h3>{pokemon.name}</h3>
        <div className="type-list">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </Link>
    </div>
  );
}

export default memo(PokemonCard);
