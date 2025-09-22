import React, { useState } from "react";
import axios from "axios";

function CadastroVendedor() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/vendedores", {
        nome,
        email,
        senha,
      });
      alert("Vendedor cadastrado com sucesso!");
    } catch (err) {
      alert("Erro ao cadastrar vendedor");
    }
  };

  return (
    <div className="container">
      <h2>Cadastrar Vendedor</h2>
      <form onSubmit={handleCadastro}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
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
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default CadastroVendedor;
