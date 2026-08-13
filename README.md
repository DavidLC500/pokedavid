# PokeDavid (ReactJS)

Aplicación React que consume la [PokeAPI](https://pokeapi.co/) para explorar, buscar y guardar Pokémon favoritos.

## Stack

- React 19 + Vite
- react-router-dom (rutas)
- react-hook-form (formulario de búsqueda)
- CSS puro (responsive)

## Estructura

```
src/
  components/   Componentes reutilizables (Card, Navbar, Layout, Loader, etc.)
  context/      FavoritesContext (useContext)
  hooks/        Custom hooks (usePokemonList, usePokemonDetail)
  pages/        Home, Detail, Favorites, Search
```

## Páginas

- **/** — listado paginado de Pokémon
- **/pokemon/:name** — detalle con stats, tipos y habilidades
- **/favoritos** — Pokémon guardados como favoritos
- **/buscar** — formulario de búsqueda por nombre o número

## Scripts

```bash
npm install
npm run dev      # entorno de desarrollo
npm run build    # build de producción
npm run lint     # oxlint
```
