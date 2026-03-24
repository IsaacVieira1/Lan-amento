import React, { useState } from "react";
import "./VipSignup.css"; 
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";



export default function VipSignin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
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
    setStatus({ type: "loading", message: "Entrando..." });

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/signin`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erro ao entrar");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.user.name);
      localStorage.setItem("userId", data.user.id || data.user._id);

      navigate("/vip");
    } catch (err) {
      setStatus({
        type: "error",
        message: "E-mail ou senha inválidos.",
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
        <h1>Entrar na Área VIP</h1>

        <p className="vip-subtext">
          Acesse sua conta <strong>VIP</strong>.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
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
          />

          <button type="submit" disabled={status.type === "loading"}>
            {status.type === "loading" ? "Entrando..." : "Entrar"}
          </button>
        </form>

        {status.type && (
          <div className={`vip-status vip-${status.type}`}>
            {status.message}
          </div>
        )}

        <p className="vip-switch">
          Ainda não tem conta?{" "}
          <span onClick={() => navigate("/vip-signup")}>Cadastre-se</span>
        </p>
      </main>
    </div>
  );
}
