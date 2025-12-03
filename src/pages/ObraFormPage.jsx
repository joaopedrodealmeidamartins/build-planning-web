import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";

export default function ObraFormPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    tipoObra: "RESIDENCIAL",
    endereco: "",
    creaCauResponsavel: "",
    cno: "",
    responsavelId: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        responsavelId: Number(form.responsavelId)
      };
      const { data } = await api.post("/obras", payload);
      navigate(`/obras/${data.id}`);
    } catch (err) {
      console.error(err);
      alert("Erro ao cadastrar obra: " + (err.response?.data?.message || err.message));
    }
  }

  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-semibold mb-4">Cadastrar nova obra</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm mb-1">Tipo de obra</label>
          <select
            name="tipoObra"
            value={form.tipoObra}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          >
            <option value="RESIDENCIAL">Residencial</option>
            <option value="COMERCIAL">Comercial</option>
            <option value="INDUSTRIAL">Industrial</option>
            <option value="OUTRA">Outra</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Endereço da obra</label>
          <input
            name="endereco"
            value={form.endereco}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">CNO</label>
            <input
              name="cno"
              value={form.cno}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">CREA/CAU responsável</label>
            <input
              name="creaCauResponsavel"
              value={form.creaCauResponsavel}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">
            ID do usuário de execução responsável (responsavelId)
          </label>
          <input
            name="responsavelId"
            value={form.responsavelId}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            Informe o ID retornado ao cadastrar o responsável (usuário de execução).
          </p>
        </div>

        <button className="bg-black text-yellow-400 px-6 py-2 rounded-full text-sm hover:opacity-90">
          Salvar obra
        </button>
      </form>
    </div>
  );
}
