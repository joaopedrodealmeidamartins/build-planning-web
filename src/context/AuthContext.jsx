import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("bp_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("bp_user");
      }
    }
  }, []);

  async function loginGerente(cnpj, senha) {
    const { data } = await api.post("/auth/login/gerente", { cnpj, senha });
    localStorage.setItem("bp_token", data.token);
    localStorage.setItem("bp_user", JSON.stringify(data.usuario));
    setUser(data.usuario);
  }

  async function loginExecucao(creaCau, senha) {
    const { data } = await api.post("/auth/login/execucao", { creaCau, senha });
    localStorage.setItem("bp_token", data.token);
    localStorage.setItem("bp_user", JSON.stringify(data.usuario));
    setUser(data.usuario);
  }

  function logout() {
    localStorage.removeItem("bp_token");
    localStorage.removeItem("bp_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loginGerente, loginExecucao, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
