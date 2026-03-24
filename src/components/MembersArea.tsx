import { useEffect, useState, } from "react";
import "./MembersArea.css";
import { FaPlay } from "react-icons/fa";
import { CommentsSection } from "./CommentsSection";
import { SocialSection } from "./SocialSection";

import { useNavigate } from "react-router-dom";

import { FaUser } from "react-icons/fa";


const bannerImages = [
  "/images/talk.webp",
  "/images/not.webp",
  "/images/banner.png",
  //"/images/brand.webp",
];


export default function Impactflix() {
  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);

  const navigate = useNavigate();

  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };


  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % bannerImages.length);
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);



  return (


    <div className="impactflix-container">

      {/* HEADER */}
      <header className="impactflix-header">
        <span className="logo">ImpactFlix+</span>

        <div className="header-right">
          <span className="user-name">Olá, Usuário</span>
          <button
            className="vip-outline-button"
            onClick={() => navigate("/vip-signup")}
          >
            <FaUser style={{ marginRight: "8px" }} />
            Área VIP
          </button>
        </div>
      </header>


      <section
        className={`impactflix-banner ${fade ? "fade-in" : "fade-out"}`}
        style={{
          backgroundImage: `url(${bannerImages[currentImage]})`,
        }}
      >
        <div className="bf-container">
          <h1 className="bf-title">
            PERSONAL <span className="yellow-text">BRAND</span>
          </h1>
          <h2 className="bf-subtitle">BLACK WORLD DOMINATION PASS</h2>

          <p className="bf-description">
            Na <strong>Black Friday</strong>, você garante acesso à autoridade no mercado
            e ainda concorre a uma <strong>viagem em Los Angeles com o Rafa</strong>.
          </p>

          <button
            className="cta-btn"
            onClick={() => navigate("/VipSignup")}
          >
            EMBARCAR AGORA
            <img src="/images/Frame 4.png" className="arrow-img" alt="seta" />
          </button>
        </div>
      </section>





      {/* AULAS */}
      <section className="impactflix-classes">
        <div className="class-card">
          <img src="/images/banner2.png" alt="Aula 01" className="class-image" />
          <div className="class-info">
            <h3>Aula 01</h3>
            <h4>Fundamentos da Autoridade Digital</h4>
            <p>
              Aprenda os pilares fundamentais para construir sua presença digital
              e se tornar uma autoridade no seu nicho.
            </p>
            <button
              className="watch-button"
              onClick={() => navigate("/VipSignup")}
            >
              <FaPlay /> Assistir
            </button>
          </div>
        </div>

        <div className="class-card">
          <img src="/images/banner3.png" alt="Aula 02" className="class-image" />
          <div className="class-info">
            <h3>Aula 02</h3>
            <h4>Estratégias de Conteúdo e Engajamento</h4>
            <p>
              Descubra como criar conteúdo que converte e engaja sua audiência,
              transformando seguidores em clientes.
            </p>
            <button
              className="watch-button"
              onClick={() => navigate("/VipSignup")}
            >
              <FaPlay /> Assistir
            </button>
          </div>
        </div>
      </section>

      <CommentsSection />


      <section className="faq-section">

        <h2 className="faq-title">FAQ.</h2>

        <div className="faq-container">

          {/* 1 */}
          <div className={`faq-item ${activeFAQ === 0 ? "active" : ""}`}>
            <button className="faq-question" onClick={() => toggleFAQ(0)}>
              <span>1. O que está incluso na Black World Domination Pass?</span>
              <span className="faq-icon">{activeFAQ === 0 ? "–" : "+"}</span>
            </button>
            <div className="faq-answer">
              Todos os cursos, e-books, PDFs, mentorias e ferramentas da Personal Brand com acesso vitalício.
            </div>
          </div>

          {/* 2 */}
          <div className={`faq-item ${activeFAQ === 1 ? "active" : ""}`}>
            <button className="faq-question" onClick={() => toggleFAQ(1)}>
              <span>2. Como funciona o sorteio da viagem?</span>
              <span className="faq-icon">{activeFAQ === 1 ? "–" : "+"}</span>
            </button>
            <div className="faq-answer">
              Os 10 primeiros compradores concorrem à World Domination Experience.
              O sorteio será realizado e divulgado oficialmente nos perfis do Rafa, com total transparência.
            </div>
          </div>

          {/* 3 */}
          <div className={`faq-item ${activeFAQ === 2 ? "active" : ""}`}>
            <button className="faq-question" onClick={() => toggleFAQ(2)}>
              <span>3. Posso parcelar o valor?</span>
              <span className="faq-icon">{activeFAQ === 2 ? "–" : "+"}</span>
            </button>
            <div className="faq-answer">
              Sim, o investimento de R$997 pode ser parcelado no cartão de crédito.
            </div>
          </div>

          {/* 4 */}
          <div className={`faq-item ${activeFAQ === 3 ? "active" : ""}`}>
            <button className="faq-question" onClick={() => toggleFAQ(3)}>
              <span>4. E se eu já comprei algum curso separadamente?</span>
              <span className="faq-icon">{activeFAQ === 3 ? "–" : "+"}</span>
            </button>
            <div className="faq-answer">
              Você ainda pode participar. O pacote é único e vitalício!
              Você não vai precisar renovar nada.
            </div>
          </div>

          {/* 5 */}
          <div className={`faq-item ${activeFAQ === 4 ? "active" : ""}`}>
            <button className="faq-question" onClick={() => toggleFAQ(4)}>
              <span>5. O acesso é realmente vitalício?</span>
              <span className="faq-icon">{activeFAQ === 4 ? "–" : "+"}</span>
            </button>
            <div className="faq-answer">
              Sim. Uma vez dentro, é pra sempre. Sem renovação, sem mensalidade, sem pegadinhas.
            </div>
          </div>

          {/* 6 */}
          <div className={`faq-item ${activeFAQ === 5 ? "active" : ""}`}>
            <button className="faq-question" onClick={() => toggleFAQ(5)}>
              <span>6. Quando começam as aulas e mentorias?</span>
              <span className="faq-icon">{activeFAQ === 5 ? "–" : "+"}</span>
            </button>
            <div className="faq-answer">
              O acesso é imediato após a confirmação da compra.
              As mentorias seguem o calendário exclusivo da comunidade.
            </div>
          </div>

          {/* 7 */}
          <div className={`faq-item ${activeFAQ === 6 ? "active" : ""}`}>
            <button className="faq-question" onClick={() => toggleFAQ(6)}>
              <span>7. Essa oferta vai voltar?</span>
              <span className="faq-icon">{activeFAQ === 6 ? "–" : "+"}</span>
            </button>
            <div className="faq-answer">
              Não! O Black World Domination Pass é uma edição única, feita apenas nesta Black.
              E depois disso acabou! Nem os cursos individuais voltam mais.
              É sua única chance.
            </div>
          </div>

        </div>

      </section>


      <SocialSection />


    </div>

  );
}
