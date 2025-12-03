import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
  const { user, loginGerente, loginExecucao } = useAuth();
  const [tipo, setTipo] = useState("GERENTE");
  const [id, setId] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (tipo === "GERENTE") {
        await loginGerente(id, senha);
      } else {
        await loginExecucao(id, senha);
      }
      navigate("/", { replace: true });
    } catch (err) {
      console.error(err);
      alert("Erro ao entrar: " + (err?.response?.data?.message || err.message));
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">BUILD PLANNING</h1>

        <div className="flex mb-2 gap-2">
          <button
            className={`flex-1 py-2 rounded-lg border text-sm ${
              tipo === "GERENTE" ? "bg-yellow-400 font-semibold" : ""
            }`}
            onClick={() => setTipo("GERENTE")}
            type="button"
          >
            Gerenciamento
          </button>
          <button
            className={`flex-1 py-2 rounded-lg border text-sm ${
              tipo === "EXECUCAO" ? "bg-yellow-400 font-semibold" : ""
            }`}
            onClick={() => setTipo("EXECUCAO")}
            type="button"
          >
            Execução
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">
              {tipo === "GERENTE" ? "CNPJ" : "CREA/CAU"}
            </label>
            <input
              value={id}
              onChange={e => setId(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Senha</label>
            <input
              type="password"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 rounded-lg text-sm">
            Entrar
          </button>
        </form>

        <div className="pt-2 border-t border-slate-200 text-center space-y-2">
          <p className="text-xs text-slate-600">
            Ainda não tem cadastro como empresa?
          </p>
          <Link
            to="/cadastro/gerente"
            className="inline-block text-xs bg-black text-yellow-400 px-4 py-2 rounded-full hover:opacity-90"
          >
            Cadastrar empresa (Gerenciamento)
          </Link>
        </div>
      </div>
    </div>
  );
}
