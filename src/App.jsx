import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardGerente from "./pages/DashboardGerente.jsx";
import DashboardExecucao from "./pages/DashboardExecucao.jsx";
import ObraFormPage from "./pages/ObraFormPage.jsx";
import MateriaisPage from "./pages/MateriaisPage.jsx";
import ObraDetalhePage from "./pages/ObraDetalhePage.jsx";
import ExecucaoFormPage from "./pages/ExecucaoFormPage.jsx";
import RelatorioPanoramaPage from "./pages/RelatorioPanoramaPage.jsx";
import CadastroGerentePage from "./pages/CadastroGerentePage.jsx";
import Layout from "./components/Layout.jsx";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Cadastro público de empresa (gerente) */}
      <Route path="/cadastro/gerente" element={<CadastroGerentePage />} />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout>
              {user?.role === "GERENCIAMENTO" ? (
                <DashboardGerente />
              ) : (
                <DashboardExecucao />
              )}
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/obras/nova"
        element={
          <PrivateRoute>
            <Layout>
              <ObraFormPage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/obras/:id"
        element={
          <PrivateRoute>
            <Layout>
              <ObraDetalhePage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/usuarios/execucao/novo"
        element={
          <PrivateRoute>
            <Layout>
              <ExecucaoFormPage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/relatorios/panorama"
        element={
          <PrivateRoute>
            <Layout>
              <RelatorioPanoramaPage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/materiais"
        element={
          <PrivateRoute>
            <Layout>
              <MateriaisPage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
