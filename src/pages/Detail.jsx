import { useParams, Link } from 'react-router-dom';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import TypeBadge from '../components/TypeBadge';
import Loader from '../components/Loader';
import FavoriteButton from '../components/FavoriteButton';

function Detail() {
  const { name } = useParams();
  const { pokemon, loading, error } = usePokemonDetail(name);

  if (loading) return <Loader />;
  if (error || !pokemon) return <p className="form-error">Pokémon no encontrado.</p>;

  return (
    <section className="detail-page">
      <Link to="/" className="back-link">
        ← Volver
      </Link>
      <div className="detail-card">
        <img src={pokemon.image} alt={pokemon.name} />
        <div className="detail-info">
          <div className="detail-header">
            <h2>
              #{String(pokemon.id).padStart(3, '0')} {pokemon.name}
            </h2>
            <FavoriteButton pokemon={pokemon} />
          </div>
          <div className="type-list">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
          <p>Altura: {pokemon.height / 10} m</p>
          <p>Peso: {pokemon.weight / 10} kg</p>
          <p>Habilidades: {pokemon.abilities.join(', ')}</p>

          <h3>Estadísticas base</h3>
          <ul className="stats-list">
            {pokemon.stats.map((stat) => (
              <li key={stat.name}>
                <span>{stat.name}</span>
                <div className="stat-bar">
                  <div
                    className="stat-bar-fill"
                    style={{ width: `${Math.min(stat.value, 100)}%` }}
                  />
                </div>
                <span>{stat.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Detail;
