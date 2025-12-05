// src/pages/MateriaisPage.jsx
import React, { useEffect, useState } from "react";
import api from "../api/axios.js";

const ETAPAS = [
  { value: "FUNDACAO", label: "Fundação" },
  { value: "ALVENARIA", label: "Alvenaria" },
  { value: "COBERTURA", label: "Cobertura" },
  { value: "INSTALACOES", label: "Instalações" },
  { value: "OUTRA", label: "Outra" },
];

export default function MateriaisPage() {
  const [materiais, setMateriais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    nome: "",
    unidade: "",
    etapaDefault: "",
  });

  async function carregarMateriais() {
    setLoading(true);
    try {
      const { data } = await api.get("/materiais/catalogo");
      setMateriais(data);
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar materiais");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarMateriais();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (!form.nome || !form.unidade) {
        alert("Preencha ao menos nome e unidade do material.");
        return;
      }

      await api.post("/materiais/catalogo", {
        nome: form.nome,
        unidade: form.unidade,
        etapaDefault: form.etapaDefault || null,
      });

      setForm({ nome: "", unidade: "", etapaDefault: "" });
      await carregarMateriais();
      alert("Material cadastrado com sucesso!");
    } catch (err) {
      console.error(err);
      alert("Erro ao cadastrar material");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Catálogo de materiais</h2>
      </div>

      <section className="bg-white border rounded-xl p-4 shadow-sm">
        <h3 className="font-semibold mb-3 text-sm">Cadastrar novo material</h3>

        <form className="space-y-3 text-sm" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs mb-1">Nome do material</label>
              <input
                name="nome"
                value={form.nome}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
                placeholder="Ex.: Cimento CP-II 50kg"
              />
            </div>
            <div>
              <label className="block text-xs mb-1">Unidade</label>
              <input
                name="unidade"
                value={form.unidade}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm"
                placeholder="Ex.: saco, m³, unid"
              />
            </div>
          </div>

          <div className="max-w-xs">
            <label className="block text-xs mb-1">
              Etapa mais comum (opcional)
            </label>
            <select
              name="etapaDefault"
              value={form.etapaDefault}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              <option value="">- Não definir -</option>
              {ETAPAS.map((e) => (
                <option key={e.value} value={e.value}>
                  {e.label}
                </option>
              ))}
            </select>
          </div>

          <button className="bg-black text-yellow-400 px-6 py-2 rounded-full text-sm hover:opacity-90">
            Salvar material
          </button>
        </form>
      </section>

      <section className="bg-white border rounded-xl p-4 shadow-sm">
        <h3 className="font-semibold mb-3 text-sm">Materiais cadastrados</h3>

        {loading ? (
          <p className="text-xs text-slate-600">Carregando...</p>
        ) : materiais.length === 0 ? (
          <p className="text-xs text-slate-600">
            Nenhum material cadastrado ainda.
          </p>
        ) : (
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left border-b text-[11px] text-slate-500">
                <th className="py-2">Nome</th>
                <th>Unidade</th>
                <th>Etapa padrão</th>
              </tr>
            </thead>
            <tbody>
              {materiais.map((m) => (
                <tr key={m.id} className="border-b last:border-0">
                  <td className="py-2">{m.nome}</td>
                  <td>{m.unidade}</td>
                  <td>{m.etapaDefault || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
