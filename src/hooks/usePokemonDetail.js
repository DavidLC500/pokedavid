import { useEffect, useState } from 'react';

const API_BASE = 'https://pokeapi.co/api/v2';

export function usePokemonDetail(nameOrId) {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!nameOrId) return;
    let cancelled = false;

    async function fetchDetail() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/pokemon/${nameOrId}`);
        if (!res.ok) throw new Error('Pokémon no encontrado');
        const data = await res.json();
        if (!cancelled) {
          setPokemon({
            id: data.id,
            name: data.name,
            image:
              data.sprites?.other?.['official-artwork']?.front_default ||
              data.sprites?.front_default,
            types: data.types.map((t) => t.type.name),
            stats: data.stats.map((s) => ({
              name: s.stat.name,
              value: s.base_stat,
            })),
            height: data.height,
            weight: data.weight,
            abilities: data.abilities.map((a) => a.ability.name),
          });
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchDetail();

    return () => {
      cancelled = true;
    };
  }, [nameOrId]);

  return { pokemon, loading, error };
}
