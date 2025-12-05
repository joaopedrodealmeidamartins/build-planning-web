// tests/LoginPage.test.jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// vamos mockar o contexto de auth
jest.mock("../src/context/AuthContext.jsx", () => ({
  useAuth: () => ({
    user: null,
    loginGerente: jest.fn(),
    loginExecucao: jest.fn()
  })
}));

import LoginPage from "../src/pages/LoginPage.jsx";

describe("LoginPage", () => {
  test("deve exibir os botões de tipo de login e o botão Entrar", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    expect(screen.getByText("Gerenciamento")).toBeInTheDocument();
    expect(screen.getByText("Execução")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /entrar/i })).toBeInTheDocument();
  });
});
