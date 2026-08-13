import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Favorites from './pages/Favorites';
import Search from './pages/Search';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pokemon/:name" element={<Detail />} />
        <Route path="favoritos" element={<Favorites />} />
        <Route path="buscar" element={<Search />} />
      </Route>
    </Routes>
  );
}

export default App;
