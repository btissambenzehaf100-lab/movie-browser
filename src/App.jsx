import { Routes, Route, NavLink } from "react-router";
import Detail from "./pages/detail";
import Favorites from "./pages/favorites";
import Home from "./pages/home";
import NotFound from "./pages/notfound";
import "./App.css";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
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
