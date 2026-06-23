import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Games from "./pages/Games";
import Teachings from "./pages/Teachings";
import Reflections from "./pages/Reflections";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/juegos" element={<Games />} />
          <Route path="/ensenanzas" element={<Teachings />} />
          <Route path="/reflexiones" element={<Reflections />} />
        </Routes>
      </main>
      <footer className="footer-watermark">
        <span>Estefany Gonzales </span>
      </footer>
    </div>
  );
}
