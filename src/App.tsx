import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Animais from "./pages/Animais";
import Livros from "./pages/Livros";
import Pessoas from "./pages/Pessoas";
import Favoritos from "./pages/Favoritos";
import { FavoritesProvider } from "./context/FavoritesContext";

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/animais" element={<Animais />} />
          <Route path="/livros" element={<Livros />} />
          <Route path="/pessoas" element={<Pessoas />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="*" element={<Animais />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;
