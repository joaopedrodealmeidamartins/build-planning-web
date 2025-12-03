import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

export default function DashboardExecucao() {
  const [obras, setObras] = useState([]);

  useEffect(() => {
    api
      .get("/obras")
      .then(({ data }) => setObras(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Minhas obras</h2>

      {obras.length === 0 && (
        <p className="text-sm text-slate-600">
          Você ainda não foi associado a nenhuma obra.
        </p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {obras.map(obra => (
          <Link
            key={obra.id}
            to={`/obras/${obra.id}`}
            className="border rounded-xl p-4 shadow-sm bg-white hover:shadow-md transition cursor-pointer"
          >
            <div className="text-xs text-slate-500 mb-1">CNO #{obra.cno}</div>
            <h3 className="font-bold mb-1">{obra.endereco}</h3>
            <p className="text-xs text-slate-600">
              Etapas cadastradas: {obra.etapas?.length || 0}
            </p>
            <p className="text-[11px] text-slate-500 mt-2">
              Clique para atualizar etapas e materiais.
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
