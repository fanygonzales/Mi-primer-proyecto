import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, type UserProfile } from "../context/AuthContext";

type Tab = "login" | "register";

interface FormData {
  username: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  email: string;
  dateOfBirth: string;
  residence: string;
  phone: string;
  church: string;
  favoriteBook: string;
}

const emptyForm: FormData = {
  username: "",
  password: "",
  confirmPassword: "",
  fullName: "",
  email: "",
  dateOfBirth: "",
  residence: "",
  phone: "",
  church: "",
  favoriteBook: "",
};

export default function Login() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("login");
  const [form, setForm] = useState<FormData>(emptyForm);
  const [error, setError] = useState("");

  const update = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.username.trim() || !form.password.trim()) {
      setError("Completa todos los campos");
      return;
    }
    if (login(form.username, form.password)) {
      navigate("/");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const required: (keyof FormData)[] = [
      "username", "password", "confirmPassword",
      "fullName", "email", "dateOfBirth", "residence", "phone",
    ];
    for (const field of required) {
      if (!form[field].trim()) {
        setError("Completa todos los campos obligatorios");
        return;
      }
    }
    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }
    if (form.password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres");
      return;
    }

    const profile: UserProfile = {
      username: form.username.trim(),
      password: form.password,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      dateOfBirth: form.dateOfBirth,
      residence: form.residence.trim(),
      phone: form.phone.trim(),
      church: form.church.trim(),
      favoriteBook: form.favoriteBook.trim(),
    };

    if (register(profile)) {
      navigate("/");
    } else {
      setError("El usuario ya existe. Elige otro nombre.");
    }
  };

  if (user) {
    return (
      <div className="page-container">
        <div className="auth-card">
          <div className="auth-avatar">
            <span className="auth-avatar-icon">🙏</span>
          </div>
          <h2 className="auth-welcome">¡Bienvenido, {user.fullName || user.username}!</h2>
          <div className="auth-profile-info">
            <div className="auth-info-item">
              <span className="auth-info-icon">📧</span>
              <span>{user.email}</span>
            </div>
            <div className="auth-info-item">
              <span className="auth-info-icon">📍</span>
              <span>{user.residence}</span>
            </div>
            <div className="auth-info-item">
              <span className="auth-info-icon">⛪</span>
              <span>{user.church || "No especificada"}</span>
            </div>
            <div className="auth-info-item">
              <span className="auth-info-icon">📖</span>
              <span>{user.favoriteBook || "No especificado"}</span>
            </div>
          </div>
          <button className="btn" onClick={() => navigate("/")}>
            Ir al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="auth-card auth-card-tabs">
        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === "login" ? "active" : ""}`}
            onClick={() => { setTab("login"); setError(""); }}
          >
            🔐 Iniciar Sesión
          </button>
          <button
            className={`auth-tab ${tab === "register" ? "active" : ""}`}
            onClick={() => { setTab("register"); setError(""); }}
          >
            ✨ Crear Cuenta
          </button>
        </div>

        {tab === "login" ? (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="auth-field">
              <label className="auth-label">👤 Usuario</label>
              <input
                type="text"
                placeholder="Tu nombre de usuario"
                value={form.username}
                onChange={update("username")}
                className="auth-input"
              />
            </div>
            <div className="auth-field">
              <label className="auth-label">🔒 Contraseña</label>
              <input
                type="password"
                placeholder="Tu contraseña"
                value={form.password}
                onChange={update("password")}
                className="auth-input"
              />
            </div>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="btn auth-submit">Entrar</button>
            <p className="auth-switch">
              ¿No tienes cuenta?{" "}
              <button type="button" className="auth-link" onClick={() => { setTab("register"); setError(""); }}>
                Regístrate aquí
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="auth-form">
            <div className="auth-form-grid">
              <div className="auth-field">
                <label className="auth-label">👤 Usuario *</label>
                <input
                  type="text"
                  placeholder="Elige un usuario"
                  value={form.username}
                  onChange={update("username")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">🔒 Contraseña *</label>
                <input
                  type="password"
                  placeholder="Mínimo 4 caracteres"
                  value={form.password}
                  onChange={update("password")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">🔒 Confirmar Contraseña *</label>
                <input
                  type="password"
                  placeholder="Repite la contraseña"
                  value={form.confirmPassword}
                  onChange={update("confirmPassword")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">📝 Nombre Completo *</label>
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  value={form.fullName}
                  onChange={update("fullName")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">📧 Correo Electrónico *</label>
                <input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={form.email}
                  onChange={update("email")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">🎂 Fecha de Nacimiento *</label>
                <input
                  type="date"
                  value={form.dateOfBirth}
                  onChange={update("dateOfBirth")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">📍 Lugar de Residencia *</label>
                <input
                  type="text"
                  placeholder="Ciudad, País"
                  value={form.residence}
                  onChange={update("residence")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">📞 Teléfono *</label>
                <input
                  type="tel"
                  placeholder="+51 999 999 999"
                  value={form.phone}
                  onChange={update("phone")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">⛪ Iglesia</label>
                <input
                  type="text"
                  placeholder="Nombre de tu iglesia"
                  value={form.church}
                  onChange={update("church")}
                  className="auth-input"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">📖 Libro Favorito de la Biblia</label>
                <input
                  type="text"
                  placeholder="Ej: Salmos, Juan..."
                  value={form.favoriteBook}
                  onChange={update("favoriteBook")}
                  className="auth-input"
                />
              </div>
            </div>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="btn auth-submit">Crear Cuenta</button>
            <p className="auth-switch">
              ¿Ya tienes cuenta?{" "}
              <button type="button" className="auth-link" onClick={() => { setTab("login"); setError(""); }}>
                Inicia sesión
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}