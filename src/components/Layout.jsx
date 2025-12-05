import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const isActive = (path) =>
    location.pathname === path ? "font-semibold text-black" : "text-slate-700";

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header className="bg-yellow-400 px-6 py-4 shadow flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-wide">BUILD PLANNING</h1>
          <p className="text-xs text-slate-800">
            {user?.role === "GERENCIAMENTO" ? "Área de gerenciamento" : "Área de execução"}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right text-xs">
            <div className="font-semibold">
              {user?.razaoSocial || user?.nome || "Usuário"}
            </div>
            <div className="text-slate-700">
              {user?.role === "GERENCIAMENTO" ? "Gerenciamento" : "Execução"}
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs border border-black px-3 py-1 rounded-full hover:bg-black hover:text-white transition"
          >
            Sair
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="w-60 bg-white border-r border-slate-200 p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-500 mb-2">
            Navegação
          </div>
          <nav className="flex flex-col gap-1 text-sm">
            <Link to="/" className={isActive("/")}>
              📊 Visão geral
            </Link>

            {user?.role === "GERENCIAMENTO" && (
              <>
                <Link to="/obras/nova" className={isActive("/obras/nova")}>
                  ➕ Nova obra
                </Link>
                <Link
                  to="/usuarios/execucao/novo"
                  className={isActive("/usuarios/execucao/novo")}
                >
                  👷 Novo responsável
                </Link>
                <Link
                  to="/materiais" className={isActive("/materiais")}
                >
                  🧱 Materiais
                </Link>
                <Link
                  to="/relatorios/panorama"
                  className={isActive("/relatorios/panorama")}
                >
                  📈 Relatórios
                </Link>
              </>
            )}
          </nav>
        </aside>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
