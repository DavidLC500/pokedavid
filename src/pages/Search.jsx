import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import PokemonCard from '../components/PokemonCard';
import Loader from '../components/Loader';

function Search() {
  const [query, setQuery] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { pokemon, loading, error } = usePokemonDetail(query);

  const onSubmit = (data) => {
    setQuery(data.pokemonName.trim().toLowerCase());
  };

  return (
    <section className="search-page">
      <h2>Buscar Pokémon</h2>
      <form className="search-form" onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Nombre o número (ej: pikachu, 25)"
          {...register('pokemonName', {
            required: 'Escribe un nombre o número',
            minLength: { value: 2, message: 'Mínimo 2 caracteres' },
          })}
        />
        <button type="submit">Buscar</button>
      </form>
      {errors.pokemonName && (
        <p className="form-error">{errors.pokemonName.message}</p>
      )}

      {loading && <Loader />}
      {error && <p className="form-error">No se encontró ese Pokémon.</p>}
      {pokemon && !loading && !error && (
        <div className="search-result">
          <PokemonCard pokemon={pokemon} />
        </div>
      )}
    </section>
  );
}

export default Search;
