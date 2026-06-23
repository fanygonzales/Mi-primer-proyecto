import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/juegos", label: "Juegos" },
  { to: "/ensenanzas", label: "Enseñanzas" },
  { to: "/reflexiones", label: "Reflexiones" },
];

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="nav-logo">
          ✝ Jóvenes de Fe
        </NavLink>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            {user ? (
              <button className="nav-link user-btn" onClick={logout}>
                👤 {user.fullName || user.username} | Salir
              </button>
            ) : (
              <NavLink to="/login" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
                🔐 Entrar
              </NavLink>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}
