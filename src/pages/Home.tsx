import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Bienvenido, Joven</h1>
        <p className="hero-subtitle">
          "No dejes que nadie te menosprecie por ser joven. Al contrario, sé un ejemplo
          para los creyentes en tu manera de hablar, en tu conducta, en tu amor, en tu fe
          y en tu pureza." <strong>— 1 Timoteo 4:12</strong>
        </p>
        <div className="hero-cards">
          <Link to="/juegos" className="hero-card" style={{ background: "linear-gradient(135deg, #f9a8d4, #f472b6)" }}>
            <span className="hero-card-icon">🎮</span>
            <h2>Juegos</h2>
            <p>Pon a prueba tu conocimiento bíblico</p>
          </Link>
          <Link to="/ensenanzas" className="hero-card" style={{ background: "linear-gradient(135deg, #93c5fd, #60a5fa)" }}>
            <span className="hero-card-icon">📖</span>
            <h2>Enseñanzas</h2>
            <p>Aprende más de la Palabra</p>
          </Link>
          <Link to="/reflexiones" className="hero-card" style={{ background: "linear-gradient(135deg, #86efac, #4ade80)" }}>
            <span className="hero-card-icon">💭</span>
            <h2>Reflexiones</h2>
            <p>Medita y crece espiritualmente</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
