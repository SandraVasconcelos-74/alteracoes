import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function VendasVendedor() {
  const { id } = useParams(); // pega o id da URL
  const [vendas, setVendas] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/vendedores/${id}/vendas`)
      .then((res) => setVendas(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const cancelarVenda = async (vendaId) => {
    try {
      await axios.put(
        `http://localhost:3000/vendedores/${id}/vendas/${vendaId}/cancelar`
      );
      setVendas(
        vendas.map((v) =>
          v.id === vendaId ? { ...v, status: "cancelada" } : v
        )
      );
    } catch (err) {
      alert("Erro ao cancelar venda");
    }
  };

  return (
    <div className="container">
      <h2>Minhas Vendas</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Produto</th>
            <th>Quantidade</th>
            <th>Status</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          {vendas.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.produto?.nome || "Produto"}</td>
              <td>{v.quantidade}</td>
              <td>{v.status}</td>
              <td>
                {v.status === "concluída" && (
                  <button onClick={() => cancelarVenda(v.id)}>
                    Cancelar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VendasVendedor;
