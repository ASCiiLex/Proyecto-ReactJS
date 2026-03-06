import { mkdirSync, writeFileSync } from 'fs';

const dirs = [
  'src/apps/buscaminas/components',
  'src/apps/buscaminas/hooks',
  'src/apps/buscaminas/logic',
  'src/apps/buscaminas/pages',

  'src/apps/sudoku/components',
  'src/apps/sudoku/hooks',
  'src/apps/sudoku/logic',
  'src/apps/sudoku/pages',

  'src/apps/catgallery/components',
  'src/apps/catgallery/hooks',
  'src/apps/catgallery/pages',

  'src/apps/rickmorty/components',
  'src/apps/rickmorty/hooks',
  'src/apps/rickmorty/pages',
  'src/apps/rickmorty/services',

  'src/components',
  'src/services',
  'src/hooks',
  'src/assets'
];

dirs.forEach(dir => {
  mkdirSync(dir, { recursive: true });
});

// Archivos base opcionales para arrancar
writeFileSync('src/apps/buscaminas/pages/BuscaminasApp.jsx', 'export default function BuscaminasApp() { return <h2>Buscaminas</h2>; }');
writeFileSync('src/apps/sudoku/pages/SudokuApp.jsx', 'export default function SudokuApp() { return <h2>Sudoku Solver</h2>; }');
writeFileSync('src/apps/catgallery/pages/CatGalleryApp.jsx', 'export default function CatGalleryApp() { return <h2>CatGallery</h2>; }');
writeFileSync('src/apps/rickmorty/pages/RickMortyApp.jsx', 'export default function RickMortyApp() { return <h2>Rick & Morty Explorer</h2>; }');

console.log('Estructura creada correctamente.');