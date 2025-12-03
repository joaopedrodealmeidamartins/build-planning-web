import React, { useEffect, useState } from "react";
import api from "../api/axios.js";

export default function RelatorioPanoramaPage() {
  const [dados, setDados] = useState(null);

  useEffect(() => {
    api
      .get("/relatorios/panorama-obras")
      .then(({ data }) => setDados(data))
      .catch(err => {
        console.error(err);
        alert("Erro ao carregar relatório");
      });
  }, []);

  if (!dados) return <p>Carregando relatório...</p>;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Panorama das obras</h2>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <div className="text-xs text-slate-500 mb-1">Total de obras</div>
          <div className="text-3xl font-bold">{dados.totalObras}</div>
        </div>

        {Object.entries(dados.porEtapa || {}).map(([etapa, total]) => (
          <div
            key={etapa}
            className="bg-white border rounded-xl p-4 shadow-sm"
          >
            <div className="text-xs text-slate-500 mb-1">
              Etapas registradas – {etapa}
            </div>
            <div className="text-3xl font-bold">{total}</div>
          </div>
        ))}
      </section>

      <section className="bg-white border rounded-xl p-4 shadow-sm">
        <h3 className="font-semibold mb-3 text-sm">Lista de obras</h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left border-b text-[11px] text-slate-500">
              <th className="py-2">CNO</th>
              <th>Endereço</th>
              <th>Responsável</th>
              <th>Qtde etapas</th>
            </tr>
          </thead>
          <tbody>
            {dados.obras?.map(obra => (
              <tr key={obra.id} className="border-b last:border-0">
                <td className="py-2">{obra.cno}</td>
                <td>{obra.endereco}</td>
                <td>{obra.responsavel?.nome}</td>
                <td>{obra.etapas?.length || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
