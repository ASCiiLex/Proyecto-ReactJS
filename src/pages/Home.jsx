import { Link } from "react-router-dom";
import "../assets/home.css";

export default function Home() {
  return (
    <section className="home-container">
      <h2 className="home-title">Proyecto Final JavaScript</h2>

      <div className="home-buttons">
        <Link to="/buscaminas" className="home-button">Buscaminas</Link>
        <Link to="/sudoku" className="home-button">Sudoku Solver</Link>
        <Link to="/catgallery" className="home-button">CatGallery</Link>
        <Link to="/rickmorty" className="home-button">Rick & Morty Explorer</Link>
      </div>

      <p className="home-footer">
        Proyecto realizado por Alejandro Sánchez Cuétara — 
        <a href="https://github.com/AlejandroSC" target="_blank"> GitHub</a>
      </p>
    </section>
  );
}