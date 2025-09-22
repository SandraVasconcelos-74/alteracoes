import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products"; 
import CartPage from "../pages/Cartpage/CartPage";
import CheckoutPage from "../pages/CheckoutPage/CheckoutPage"; 
import Suplementos from "../pages/Suplementos/Suplementos"; 
import Login from "../pages/Login/Login"; // ✅ nova importação

// Novas páginas
import ClientePage from "../pages/ClientePage";
import VendedorPage from "../pages/VendedorPage";
import AdicionarProduto from "../pages/AdicionarProduto";
import LoginVendedor from "../pages/Vendedor/LoginVendedor";
import CadastroVendedor from "../pages/Vendedor/CadastroVendedor";
import VendasVendedor from "../pages/Vendedor/VendasVendedor";

const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/produtos" element={<Products />} />
      <Route path="/carrinho" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/suplementos" element={<Suplementos />} />
      <Route path="/login" element={<Login />} /> {/* ✅ nova rota */}

      {/* Rotas de cliente e vendedor */}
      <Route path="/cliente/:id" element={<ClientePage />} />
      <Route path="/vendedor/:id" element={<VendedorPage />} />
      <Route path="/vendedor/:id/adicionar" element={<AdicionarProduto />} />
      <Route path="/vendedor/login" element={<LoginVendedor />} />
      <Route path="/vendedor/cadastro" element={<CadastroVendedor />} />
      <Route path="/vendedor/:id/vendas" element={<VendasVendedor />} />
    </Routes>
  );
};

export default Routers;
