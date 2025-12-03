import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const ETAPAS = [
  { value: "FUNDACAO", label: "Fundação" },
  { value: "ALVENARIA", label: "Alvenaria" },
  { value: "COBERTURA", label: "Cobertura" },
  { value: "INSTALACOES", label: "Instalações" }
];

const SUB_ETAPAS = [
  { value: "TERRAPLANAGEM", label: "Terraplanagem" },
  { value: "PERFURACOES", label: "Perfurações" },
  { value: "VIGA_BALDRAME", label: "Viga baldrame" },
  { value: "PILARES", label: "Pilares" },
  { value: "VIGA_COROAMENTO", label: "Viga de coroamento" },
  { value: "LAJE", label: "Laje" },
  { value: "INST_ELETRICAS", label: "Inst. elétricas" },
  { value: "INST_HIDRAULICAS", label: "Inst. hidráulicas" }
];

export default function ObraDetalhePage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [obra, setObra] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formEtapa, setFormEtapa] = useState({
    tipo: "FUNDACAO",
    subEtapa: "",
    status: "EM_ANDAMENTO",
    justificativaTipo: "CHUVA",
    justificativaDescricao: ""
  });

  const [formMaterial, setFormMaterial] = useState({
    materialId: "",
    etapa: "FUNDACAO",
    quantidade: ""
  });

  const [catalogoMateriais, setCatalogoMateriais] = useState([]);

  async function carregarObra() {
    setLoading(true);
    try {
      const { data } = await api.get(`/obras/${id}`);
      setObra(data);
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar obra");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarObra();
    api
      .get("/materiais/catalogo")
      .then(({ data }) => setCatalogoMateriais(data))
      .catch(err => console.error("Erro ao carregar materiais:", err));
  }, [id]);

  function handleChangeEtapa(e) {
    const { name, value } = e.target;
    setFormEtapa(prev => ({ ...prev, [name]: value }));
  }

  function handleChangeMaterial(e) {
    const { name, value } = e.target;
    setFormMaterial(prev => ({ ...prev, [name]: value }));
  }

  async function salvarEtapa(e) {
    e.preventDefault();
    try {
      const payload = {
        tipo: formEtapa.tipo,
        subEtapa: formEtapa.subEtapa || null,
        status: formEtapa.status,
        justificativa:
          formEtapa.status === "EM_ANDAMENTO"
            ? null
            : formEtapa.justificativaDescricao
            ? {
                tipo: formEtapa.justificativaTipo,
                descricao: formEtapa.justificativaDescricao
              }
            : null
      };

      await api.put(`/etapas/obra/${id}/status`, payload);
      await carregarObra();
      alert("Etapa atualizada com sucesso!");
    } catch (err) {
      console.error(err);
      alert("Erro ao atualizar etapa");
    }
  }

  async function salvarMaterial(e) {
    e.preventDefault();
    try {
      const payload = {
        obraId: Number(id),
        materialId: Number(formMaterial.materialId),
        etapa: formMaterial.etapa,
        quantidade: Number(formMaterial.quantidade)
      };
      await api.post("/materiais/pedido", payload);
      await carregarObra();
      alert("Pedido de material registrado!");
    } catch (err) {
      console.error(err);
      alert("Erro ao registrar material");
    }
  }

  if (loading) return <p>Carregando...</p>;
  if (!obra) return <p>Obra não encontrada.</p>;

  const isExecucao = user?.role === "EXECUCAO";

  return (
    <div className="space-y-6">
      <section className="bg-white border rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 mb-1">CNO #{obra.cno}</div>
            <h2 className="text-lg font-semibold">{obra.endereco}</h2>
            <p className="text-xs text-slate-600 mt-1">
              Tipo: {obra.tipoObra} | Responsável: {obra.responsavel?.nome}
            </p>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Etapas cadastradas</h3>
          {obra.etapas?.length === 0 && (
            <p className="text-xs text-slate-600">
              Nenhuma etapa registrada ainda.
            </p>
          )}
          <ul className="space-y-2 text-xs">
            {obra.etapas?.map(etapa => (
              <li
                key={etapa.id}
                className="border border-slate-200 rounded-lg px-3 py-2 flex justify-between"
              >
                <div>
                  <div className="font-semibold">
                    {etapa.tipo} {etapa.subEtapa && `• ${etapa.subEtapa}`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Status: {etapa.status}
                    {etapa.justificativa && (
                      <> • Justificativa: {etapa.justificativa.tipo}</>
                    )}
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 text-right">
                  Início real:{" "}
                  {etapa.dataRealInicio
                    ? new Date(etapa.dataRealInicio).toLocaleDateString()
                    : "-"}
                  <br />
                  Fim real:{" "}
                  {etapa.dataRealFim
                    ? new Date(etapa.dataRealFim).toLocaleDateString()
                    : "-"}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {isExecucao && (
          <div className="bg-white border rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Atualizar etapa</h3>
            <form className="space-y-3 text-sm" onSubmit={salvarEtapa}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs mb-1">Etapa</label>
                  <select
                    name="tipo"
                    value={formEtapa.tipo}
                    onChange={handleChangeEtapa}
                    className="w-full border rounded-lg px-2 py-2 text-xs"
                  >
                    {ETAPAS.map(e => (
                      <option key={e.value} value={e.value}>
                        {e.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-1">Subetapa (opcional)</label>
                  <select
                    name="subEtapa"
                    value={formEtapa.subEtapa}
                    onChange={handleChangeEtapa}
                    className="w-full border rounded-lg px-2 py-2 text-xs"
                  >
                    <option value="">-</option>
                    {SUB_ETAPAS.map(s => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs mb-1">Status</label>
                <select
                  name="status"
                  value={formEtapa.status}
                  onChange={handleChangeEtapa}
                  className="w-full border rounded-lg px-2 py-2 text-xs"
                >
                  <option value="EM_ANDAMENTO">Em andamento</option>
                  <option value="FINALIZADO">Finalizado</option>
                </select>
              </div>

              {formEtapa.status === "FINALIZADO" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs mb-1">
                        Tipo de justificativa (se houver atraso)
                      </label>
                      <select
                        name="justificativaTipo"
                        value={formEtapa.justificativaTipo}
                        onChange={handleChangeEtapa}
                        className="w-full border rounded-lg px-2 py-2 text-xs"
                      >
                        <option value="CHUVA">Chuva</option>
                        <option value="FALHA_PROJETO">Falha de projeto</option>
                        <option value="ATRASO_MATERIAIS">
                          Atraso na entrega de materiais
                        </option>
                        <option value="OUTRO">Outro</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">
                      Descrição da justificativa (opcional)
                    </label>
                    <textarea
                      name="justificativaDescricao"
                      value={formEtapa.justificativaDescricao}
                      onChange={handleChangeEtapa}
                      className="w-full border rounded-lg px-2 py-2 text-xs"
                      rows={3}
                    />
                  </div>
                </>
              )}

              <button className="bg-black text-yellow-400 px-4 py-2 rounded-full text-xs hover:opacity-90">
                Salvar etapa
              </button>
            </form>
          </div>
        )}
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Materiais</h3>
          {obra.materiaisPedidos?.length === 0 && (
            <p className="text-xs text-slate-600">
              Nenhum pedido de material registrado.
            </p>
          )}
          <ul className="space-y-2 text-xs">
            {obra.materiaisPedidos?.map(m => (
              <li
                key={m.id}
                className="border border-slate-200 rounded-lg px-3 py-2 flex justify-between items-center"
              >
                <div>
                  <div className="font-semibold">
                    {m.material?.nome} • {m.quantidade} {m.material?.unidade}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Etapa: {m.etapa} • Status: {m.statusPedido}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {isExecucao && (
          <div className="bg-white border rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Registrar pedido de material</h3>
            <form className="space-y-3 text-sm" onSubmit={salvarMaterial}>
              <div>
                <label className="block text-xs mb-1">Material</label>
                <select
                  name="materialId"
                  value={formMaterial.materialId}
                  onChange={handleChangeMaterial}
                  className="w-full border rounded-lg px-2 py-2 text-xs"
                >
                  <option value="">Selecione um material</option>
                  {catalogoMateriais.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.nome} ({m.unidade})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 mt-1">
                  Os materiais são cadastrados pelo gerente na área de gerenciamento.
                </p>
              </div>

              <div>
                <label className="block text-xs mb-1">Etapa relacionada</label>
                <select
                  name="etapa"
                  value={formMaterial.etapa}
                  onChange={handleChangeMaterial}
                  className="w-full border rounded-lg px-2 py-2 text-xs"
                >
                  {ETAPAS.map(e => (
                    <option key={e.value} value={e.value}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs mb-1">Quantidade</label>
                <input
                  name="quantidade"
                  value={formMaterial.quantidade}
                  onChange={handleChangeMaterial}
                  className="w-full border rounded-lg px-2 py-2 text-xs"
                />
              </div>

              <button className="bg-black text-yellow-400 px-4 py-2 rounded-full text-xs hover:opacity-90">
                Registrar pedido
              </button>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
