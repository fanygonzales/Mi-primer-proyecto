import { createContext, useContext, useState, type ReactNode } from "react";

export interface UserProfile {
  username: string;
  password: string;
  fullName: string;
  email: string;
  dateOfBirth: string;
  residence: string;
  phone: string;
  church: string;
  favoriteBook: string;
}

interface AuthContextType {
  user: UserProfile | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  register: (profile: UserProfile) => boolean;
  getUsers: () => UserProfile[];
}

const AuthContext = createContext<AuthContextType | null>(null);

function loadUsers(): UserProfile[] {
  try {
    return JSON.parse(localStorage.getItem("users") || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users: UserProfile[]) {
  localStorage.setItem("users", JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem("currentUser");
    if (stored) {
      try { return JSON.parse(stored); } catch { return null; }
    }
    return null;
  });

  const login = (username: string, password: string) => {
    const users = loadUsers();
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (found) {
      localStorage.setItem("currentUser", JSON.stringify(found));
      setUser(found);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  const register = (profile: UserProfile) => {
    const users = loadUsers();
    if (users.some((u) => u.username === profile.username)) {
      return false;
    }
    users.push(profile);
    saveUsers(users);
    localStorage.setItem("currentUser", JSON.stringify(profile));
    setUser(profile);
    return true;
  };

  const getUsers = () => loadUsers();

  return (
    <AuthContext.Provider value={{ user, login, logout, register, getUsers }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
