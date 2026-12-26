import { Routes, Route, NavLink } from "react-router";
import Detail from "./pages/detail";
import Favorites from "./pages/favorites";
import Home from "./pages/home";
import NotFound from "./pages/notfound";

function App() {
  return (
    <>
      <nav className="flex gap-2 border-b border-gray-200 bg-white p-4">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
      </nav>
      <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/movie/:id" element={<Detail/>}/>
        <Route path="/favorites" element={<Favorites/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      </main>
    </>
  );
}

export default App;
