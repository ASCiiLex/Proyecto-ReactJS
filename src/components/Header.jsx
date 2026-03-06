import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="main-header">
      <h1 className="header-title">Proyecto ReactJS</h1>

      <nav className="header-nav">
        <Link to="/" className="nav-link">Inicio</Link>
        <Link to="/buscaminas" className="nav-link">Buscaminas</Link>
        <Link to="/sudoku" className="nav-link">Sudoku</Link>
        <Link to="/catgallery" className="nav-link">CatGallery</Link>
        <Link to="/rickmorty" className="nav-link">Rick & Morty</Link>
      </nav>
    </header>
  );
}