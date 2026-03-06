import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import BuscaminasApp from "./apps/buscaminas/pages/BuscaminasApp";
import SudokuApp from "./apps/sudoku/pages/SudokuApp";
import CatGalleryApp from "./apps/catgallery/pages/CatGalleryApp";
import RickMortyApp from "./apps/rickmorty/pages/RickMortyApp";

export default function App() {
  return (
    <BrowserRouter basename="/Proyecto-ReactJS">
      <Header />

      <main>
        <Routes>
          <Route path="/buscaminas" element={<BuscaminasApp />} />
          <Route path="/sudoku" element={<SudokuApp />} />
          <Route path="/catgallery" element={<CatGalleryApp />} />
          <Route path="/rickmorty" element={<RickMortyApp />} />

          {/* Ruta por defecto */}
          <Route path="*" element={<BuscaminasApp />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}