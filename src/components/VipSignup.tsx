import React, { useState } from "react";
import "./VipSignup.css";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

export default function VipSignup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [status, setStatus] = useState<{
    type: "success" | "error" | "loading" | "";
    message: string;
  }>({ type: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Enviando..." });

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erro ao cadastrar");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.user.name);
      localStorage.setItem("userId", data.user.id || data.user._id);

      navigate("/vip");
    } catch (err) {
      setStatus({
        type: "error",
        message: "Erro ao cadastrar. Verifique os dados.",
      });
    }
  };

  return (
    <div className="vip-background">
      <div className="blob"></div>
      <div className="blob"></div>
      <div className="blob"></div>

      <div className="vip-overlay"></div>

      <header className="vip-logo">
        <span className="logo">ImpactFlix+</span>
      </header>

      <button className="vip-back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft size={18} /> Voltar
      </button>

      <main className="vip-form-container">
        <h1>Cadastro Área VIP</h1>

        <p className="vip-subtext">
          Você está se cadastrando na <strong>Área VIP</strong>.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nome completo"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Telefone"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
          />

          <button type="submit" disabled={status.type === "loading"}>
            {status.type === "loading" ? "Enviando..." : "Cadastrar"}
          </button>
        </form>

        {status.type && (
          <div className={`vip-status vip-${status.type}`}>
            {status.message}
          </div>
        )}

        <p className="vip-switch">
          Já tem uma conta?{" "}
          <span onClick={() => navigate("/signin")}>Entre</span>
        </p>
      </main>
    </div>
  );
}
