// tests/Layout.test.jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// mock do useAuth
jest.mock("../src/context/AuthContext.jsx", () => ({
  useAuth: () => ({
    user: {
      role: "GERENCIAMENTO",
      razaoSocial: "Construtora XPTO"
    },
    logout: jest.fn()
  })
}));

import Layout from "../src/components/Layout.jsx";

describe("Layout", () => {
  test("deve exibir nome da empresa e links de gerenciamento", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Layout>
          <div>conteúdo interno</div>
        </Layout>
      </MemoryRouter>
    );

    // nome em cima
    expect(screen.getByText("Construtora XPTO")).toBeInTheDocument();

    // links do menu lateral
    expect(screen.getByText(/Visão geral/i)).toBeInTheDocument();
    expect(screen.getByText(/Nova obra/i)).toBeInTheDocument();
    expect(screen.getByText(/Novo responsável/i)).toBeInTheDocument();
    expect(screen.getByText(/Relatórios/i)).toBeInTheDocument();
  });
});
