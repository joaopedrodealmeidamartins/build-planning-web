import React, { useState } from "react";
import api from "../api/axios.js";

export default function ExecucaoFormPage() {
  const [form, setForm] = useState({
    nome: "",
    cpf: "",
    endereco: "",
    creaCau: "",
    telefone: "",
    email: "",
    dataNascimento: "",
    senha: ""
  });

  const [createdId, setCreatedId] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await api.post("/usuarios/execucao", form);
      setCreatedId(data.id);
      alert("Responsável cadastrado com sucesso!");
    } catch (err) {
      console.error(err);
      alert("Erro ao cadastrar responsável: " + (err.response?.data?.message || err.message));
    }
  }

  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-semibold mb-4">Cadastrar responsável (execução)</h2>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Nome</label>
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">CPF</label>
            <input
              name="cpf"
              value={form.cpf}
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

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">CREA/CAU</label>
            <input
              name="creaCau"
              value={form.creaCau}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Telefone</label>
            <input
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">E-mail</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Data de nascimento</label>
            <input
              type="date"
              name="dataNascimento"
              value={form.dataNascimento}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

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

        <button className="bg-black text-yellow-400 px-6 py-2 rounded-full text-sm hover:opacity-90">
          Salvar responsável
        </button>
      </form>

      {createdId && (
        <p className="mt-4 text-xs text-slate-600">
          ID do responsável criado: <strong>{createdId}</strong><br />
          Use esse ID ao cadastrar uma obra.
        </p>
      )}
    </div>
  );
}
