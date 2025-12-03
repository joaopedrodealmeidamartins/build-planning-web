import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios.js";

export default function CadastroGerentePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    razaoSocial: "",
    inscricaoEstadual: "",
    cnpj: "",
    dataFundacao: "",
    telefone: "",
    email: "",
    endereco: "",
    senha: ""
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post("/usuarios/gerente", {
        ...form,
        dataFundacao: form.dataFundacao || null
      });
      alert("Empresa cadastrada com sucesso! Você já pode fazer login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Erro ao cadastrar empresa: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl">
        <h1 className="text-xl font-bold mb-4 text-center">
          Cadastro de empresa (Gerenciamento)
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Razão social</label>
              <input
                name="razaoSocial"
                value={form.razaoSocial}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Inscrição estadual</label>
              <input
                name="inscricaoEstadual"
                value={form.inscricaoEstadual}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">CNPJ</label>
              <input
                name="cnpj"
                value={form.cnpj}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Data de fundação</label>
              <input
                type="date"
                name="dataFundacao"
                value={form.dataFundacao}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Telefone</label>
              <input
                name="telefone"
                value={form.telefone}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">E-mail</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Endereço</label>
            <input
              name="endereco"
              value={form.endereco}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Senha</label>
              <input
                type="password"
                name="senha"
                value={form.senha}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            <Link to="/login" className="text-xs text-slate-600 underline">
              Voltar para login
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="bg-black text-yellow-400 px-6 py-2 rounded-full text-sm hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Salvando..." : "Cadastrar empresa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
