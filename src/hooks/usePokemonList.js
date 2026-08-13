import { useEffect, useState } from 'react';

const API_BASE = 'https://pokeapi.co/api/v2';
const PAGE_SIZE = 24;

export function usePokemonList(page) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchList() {
      setLoading(true);
      setError(null);
      try {
        const offset = page * PAGE_SIZE;
        const listRes = await fetch(
          `${API_BASE}/pokemon?limit=${PAGE_SIZE}&offset=${offset}`
        );
        if (!listRes.ok) throw new Error('No se pudo obtener el listado de Pokémon');
        const listData = await listRes.json();

        const details = await Promise.all(
          listData.results.map(async (item) => {
            const res = await fetch(item.url);
            if (!res.ok) throw new Error(`No se pudo obtener ${item.name}`);
            const data = await res.json();
            return {
              id: data.id,
              name: data.name,
              image:
                data.sprites?.other?.['official-artwork']?.front_default ||
                data.sprites?.front_default,
              types: data.types.map((t) => t.type.name),
            };
          })
        );

        if (!cancelled) {
          setPokemons(details);
          setTotalCount(listData.count);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchList();

    return () => {
      cancelled = true;
    };
  }, [page]);

  return { pokemons, loading, error, totalCount, pageSize: PAGE_SIZE };
}
