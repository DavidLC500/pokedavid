import { useState } from 'react';
import { usePokemonList } from '../hooks/usePokemonList';
import PokemonCard from '../components/PokemonCard';
import Loader from '../components/Loader';

function Home() {
  const [page, setPage] = useState(0);
  const { pokemons, loading, error, totalCount, pageSize } = usePokemonList(page);

  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  return (
    <section className="home-page">
      <h2>Explora PokeDavid</h2>

      {loading && <Loader />}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="pokemon-grid">
            {pokemons.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>

          <div className="pagination">
            <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
              Anterior
            </button>
            <span>
              Página {page + 1} de {totalPages}
            </span>
            <button
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Home;
