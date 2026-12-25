import { Routes, Route, NavLink } from "react-router";
import Detail from "./pages/detail";
import Favorites from "./pages/favorites";
import Home from "./pages/home";
import NotFound from "./pages/notfound";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/" className="text-3xl font-bold text-blue-600">Home</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/movie/:id" element={<Detail/>}/>
        <Route path="/favorites" element={<Favorites/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </>
  );
}

export default App;
