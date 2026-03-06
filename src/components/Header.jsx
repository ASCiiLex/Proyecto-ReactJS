import { Link, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className={isHome ? "header-large" : "header-small"}>
      <h1 className="header-title">ProyectoJS - ReactJS</h1>

      <nav className="header-buttons">
        <Link to="/buscaminas" className="header-btn">Buscaminas</Link>
        <Link to="/sudoku" className="header-btn">Sudoku</Link>
        <Link to="/catgallery" className="header-btn">CatGallery</Link>
        <Link to="/rickmorty" className="header-btn">Rick & Morty</Link>
      </nav>
    </header>
  );
}