import React from "react";
import { FaDownload, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Entregaveis.css";

import { FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa"
import { ScrollToTop } from "./ScrollToTop";

interface Livro {
  id: number;
  titulo: string;
  resumo: string;
  capa: string;
  pdf: string;
}

const livros: Livro[] = [
  { id: 1, titulo: "Guia de IA", resumo: "Aprenda sobre inteligência artificial passo a passo.", capa: "/capas/ia.jpg", pdf: "/pdfs/ia.pdf" },
  { id: 2, titulo: "Design Apple Style", resumo: "Dicas e técnicas para criar interfaces minimalistas.", capa: "/capas/design.jpg", pdf: "/pdfs/design.pdf" },
  { id: 3, titulo: "React Avançado", resumo: "Componentes, Hooks e State Management.", capa: "/capas/react.jpg", pdf: "/pdfs/react.pdf" },
  { id: 4, titulo: "Node.js Backend", resumo: "Criando APIs escaláveis e seguras.", capa: "/capas/node.jpg", pdf: "/pdfs/node.pdf" },
  { id: 5, titulo: "UI/UX Moderno", resumo: "Design centrado no usuário com Figma e prototipagem.", capa: "/capas/uiux.jpg", pdf: "/pdfs/uiux.pdf" },
  { id: 6, titulo: "Python para Data Science", resumo: "Análise de dados, pandas e visualização.", capa: "/capas/python.jpg", pdf: "/pdfs/python.pdf" },
  { id: 7, titulo: "Guia de IA", resumo: "Aprenda sobre inteligência artificial passo a passo.", capa: "/capas/ia.jpg", pdf: "/pdfs/ia.pdf" },
  { id: 8, titulo: "Design Apple Style", resumo: "Dicas e técnicas para criar interfaces minimalistas.", capa: "/capas/design.jpg", pdf: "/pdfs/design.pdf" },
  { id: 9, titulo: "React Avançado", resumo: "Componentes, Hooks e State Management.", capa: "/capas/react.jpg", pdf: "/pdfs/react.pdf" },
];

const Entregaveis: React.FC = () => {
  const navigate = useNavigate();

  return (

    <div className="entregaveis-container">
      <ScrollToTop />
      <header className="entregaveis-header">
        <div className="blobs">
          <div className="blob blob1"></div>
          <div className="blob blob2"></div>
        </div>
        <button className="back2-button" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Voltar
        </button>
        <div className="header-text">
          <h1>Entregáveis</h1>
          <p>Baixe os PDFs das nossas aulas e materiais exclusivos.</p>
        </div>
      </header>

      <hr className="divider" />

      <main className="entregaveis-main">
        {livros.map((livro) => (
          <div key={livro.id} className="livro-card">
            <img src={livro.capa} alt={livro.titulo} className="livro-capa" />
            <div className="livro-info">
              <hr className="divider" />
              <h2 className="livro-titulo">{livro.titulo}</h2>
              <p className="livro-resumo">{livro.resumo}</p>
              <a href={livro.pdf} download className="download-button">
                <FaDownload /> Baixar PDF
              </a>
            </div>

          </div>

        ))}

      </main>
      <footer className="entregaveis-footer">
        <p>© 2025 OI Digital Media. Todos os direitos reservados.</p>
        <p className="footer-social">Siga-nos nas redes sociais</p>
        <div className="footer-icons">
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
            <FaYoutube />
          </a>
        </div>
      </footer>

    </div>

  );
};

export default Entregaveis;
