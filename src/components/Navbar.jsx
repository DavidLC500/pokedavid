import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">PokeDavid</div>
      <nav className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Inicio
        </NavLink>
        <NavLink to="/favoritos" className={({ isActive }) => (isActive ? 'active' : '')}>
          Favoritos
        </NavLink>
        <NavLink to="/buscar" className={({ isActive }) => (isActive ? 'active' : '')}>
          Buscar
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
