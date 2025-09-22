import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginVendedor() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/vendedores/login", {
        email,
        senha,
      });
      localStorage.setItem("vendedorId", res.data.id);
      navigate(`/vendedor/${res.data.id}/vendas`);
    } catch (err) {
      alert("Erro ao fazer login");
    }
  };

  return (
    <div className="container">
      <h2>Login do Vendedor</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

export default LoginVendedor;
