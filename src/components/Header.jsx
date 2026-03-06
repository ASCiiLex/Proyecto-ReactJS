import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <h1>Proyecto ReactJS</h1>
      <nav>
        <Link to="/buscaminas">Buscaminas</Link>
        <Link to="/sudoku">Sudoku</Link>
        <Link to="/catgallery">CatGallery</Link>
        <Link to="/rickmorty">Rick & Morty</Link>
      </nav>
    </header>
  );
}