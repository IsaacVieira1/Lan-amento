import { useNavigate } from "react-router-dom";
import "./VIP.css";
import { FaHome, FaBookOpen, FaUsers, FaRobot } from "react-icons/fa";
import SocialSection from "./SocialSection";

import { FaFilePdf } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

import "./VIP.css";
import {
    TbDeviceMobile,
    TbDeviceTablet,
    TbDeviceLaptop,
    TbWorld,
    TbBrandAndroid,
} from "react-icons/tb";


interface VideoItem {
    title: string;
    thumbnail: string;
    description?: string;
}

const aulasExtras = [
    {
        title: "Aula 1 – Domine o Impacto",
        thumb: "/images/ex1.webp"
    },
    {
        title: "Aula 2 – Estratégias Modernas",
        thumb: "/images/ex2.webp"
    },
    {
        title: "Aula 3 – Criatividade Aplicada",
        thumb: "/images/ex3.webp"
    },
    {
        title: "Aula 4 – Comunicação e Marca",
        thumb: "/images/ex4.webp"
    }
];

const aulas: VideoItem[] = [
    {
        title: "Introdução ao Marketing de Impacto",
        thumbnail: "/images/banner1.webp",
        description: "Conceitos essenciais e estratégias modernas."
    },
    {
        title: "Copywriting Avançado",
        thumbnail: "/images/banner2.webp",
        description: "Aprenda técnicas de persuasão em alto nível."
    },
    {
        title: "Branding para Criadores",
        thumbnail: "/images/banner3.webp",
        description: "Posicionamento e narrativa de marca."
    },
    {
        title: "Introdução ao Marketing de Impacto",
        thumbnail: "/images/banner1.webp",
        description: "Conceitos essenciais e estratégias modernas."
    },
    {
        title: "Copywriting Avançado",
        thumbnail: "/images/banner2.webp",
        description: "Aprenda técnicas de persuasão em alto nível."
    },
    {
        title: "Branding para Criadores",
        thumbnail: "/images/banner3.webp",
        description: "Posicionamento e narrativa de marca."
    }
];

const aulasIA: VideoItem[] = [
    {
        title: "IA aplicada ao Marketing",
        thumbnail: "/images/ia1.webp",
        description: "Como usar IA para acelerar conteúdo."
    },
    {
        title: "Automação com IA",
        thumbnail: "/images/ia2.webp",
        description: "Fluxos inteligentes de produção."
    },
    {
        title: "Chatbots e Funis",
        thumbnail: "/images/ia3.webp",
        description: "Construa funis usando agentes de IA."
    },
    {
        title: "IA aplicada ao Marketing",
        thumbnail: "/images/ia1.webp",
        description: "Como usar IA para acelerar conteúdo."
    },
    {
        title: "Automação com IA",
        thumbnail: "/images/ia2.webp",
        description: "Fluxos inteligentes de produção."
    },
    {
        title: "Chatbots e Funis",
        thumbnail: "/images/ia3.webp",
        description: "Construa funis usando agentes de IA."
    }
];

export default function VIP() {
    const navigate = useNavigate();



    function scrollCarousel(direction: "left" | "right", id: string) {
        const carousel = document.getElementById(id);
        if (!carousel) return;

        const scrollAmount = carousel.clientWidth; // rola o tamanho visível
        if (direction === "left") {
            carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
            carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    }

    return (
        <div className="vip-container">

            {/* NAV SUPERIOR */}
            <header className="vip-header">
                <div className="vip-header-left">
                    <span className="logo">ImpactFlix+</span>
                </div>
                <nav className="vip-nav">
                    <FaHome onClick={() => navigate("/members")} />
                    <FaBookOpen onClick={() => navigate("/entregaveis")} />
                    <FaUsers onClick={() => navigate("/comunidade")} />
                </nav>
            </header>

            {/* BANNER PRINCIPAL */}
            <section className="vip-banner">
                <video
                    src="/images/Meu Vídeo3.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                ></video>

                <div className="banner-content">
                    <h1> Aproveite o nosso conteúdo <span className="premium-word">Premium</span></h1>
                    <p>Aprenda com clareza. Evolua com velocidade. Estilo Personal Brand.</p>
                    <button className="banner-btn">Assistir Agora</button>
                </div>
            </section>


            {/* CARROSSEL – AULAS */}
            <section className="vip-section">
                <h2>Aulas Recentes</h2>
                <div className="carousel-wrapper">
                    <button className="carousel-arrow left" onClick={() => scrollCarousel("left", "recentes")}>
                        &#10094;
                    </button>

                    <div id="recentes" className="carousel">
                        {aulas.map((video, index) => (
                            <div key={index} className="carousel-item">
                                <img src={video.thumbnail} alt={video.title} />
                                <div className="item-info">
                                    <h3>{video.title}</h3>
                                    <p>{video.description}</p>
                                    <button className="watch-btn">Assistir</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="carousel-arrow right" onClick={() => scrollCarousel("right", "recentes")}>
                        &#10095;
                    </button>
                </div>
            </section>


            {/* CARROSSEL – IA */}
            <section className="vip-section">
                <h2>Aulas de IA</h2>
                <div className="carousel-wrapper">
                    <button className="carousel-arrow left" onClick={() => scrollCarousel("left", "ia")}>
                        &#10094;
                    </button>

                    <div id="ia" className="carousel">
                        {aulasIA.map((video, index) => (
                            <div key={index} className="carousel-item">
                                <img src={video.thumbnail} alt={video.title} />
                                <div className="item-info">
                                    <h3>{video.title}</h3>
                                    <p>{video.description}</p>
                                    <div className="two-buttons">
                                        <button className="watch-btn">Assistir</button>
                                        <button className="ia-btn" onClick={() => navigate("/ia")}>
                                            <FaRobot className="ia-icon" />
                                            Ir para IA
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="carousel-arrow right" onClick={() => scrollCarousel("right", "ia")}>
                        &#10095;
                    </button>
                </div>
            </section>


            {/* BANNER APPLE TV – PDF */}
            <section className="pdf-apple-banner">
                <div className="pdf-left">
                    <h1 className="pdf-logo" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <FaFilePdf style={{ color: "#ffd60a", fontSize: "1.8rem" }} />
                        PDFs Premium
                    </h1>
                    <h2>Baixe materiais exclusivos todas as semanas.</h2>

                    <button className="pdf-btn-main" onClick={() => navigate("/entregaveis")}>
                        Acessar PDFs Agora
                    </button>

                    <p className="pdf-small-text">Conteúdo atualizado frequentemente.</p>
                </div>

                {/* Lado direito: imagens dos PDFs */}
                <div className="pdf-right">
                    <img className="pdf-cover" src="/images/c695d1b813567a20d37a55da3bebb4445a2be9ad.png" alt="PDF 1" />
                    <img className="pdf-cover" src="/images/c695d1b813567a20d37a55da3bebb4445a2be9ad.png" alt="PDF 2" />
                    <img className="pdf-cover" src="/images/c695d1b813567a20d37a55da3bebb4445a2be9ad.png" alt="PDF 3" />
                </div>

                {/* Blob extra colorido animado */}
                <div className="blob-extra"></div>
            </section>

            <div className="extra-wrapper">

                {/* BANNER ENORME APPLE TV */}
                <section className="extra-banner">
                    <img src="/images/not.webp" className="extra-bg" />

                    <div className="extra-content">
                        <p className="extra-badge">Aulas Extras</p>
                        <h1 className="extra-title">
                            Domine Habilidades Avançadas<br />
                            com o nosso conteúdo exclusivo
                        </h1>

                        <p className="extra-sub">
                            Aprendizado premium com qualidade Personal Brand.
                        </p>

                        <button className="extra-btn">
                            Assistir Agora <FiArrowRight />
                        </button>
                    </div>
                </section>

                {/* CARDS EMBAIXO – IGUAL APPLE TV */}
                <section className="extra-cards-section">
                    <h2 className="extra-cards-title">Aulas Extras Disponíveis</h2>

                    <div className="extra-cards-grid">
                        {aulasExtras.map((aula, index) => (
                            <div key={index} className="extra-card">
                                <img src={aula.thumb} className="extra-card-img" />

                                <div className="extra-card-info">
                                    <h3 className="extra-card-title">{aula.title}</h3>


                                    <button className="extra-card-btn">
                                        Assistir Agora <FiArrowRight />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>


            </div>

            <section className="apple-devices-section">
                <h1 className="ads-title">Assista em qualquer lugar.</h1>

                <div>

                    <a
                        className="ads-link-top"
                        onClick={() => navigate("/aulasextras")}
                    >
                        Assistir a aulas extras <FiArrowRight className="arrow-icon" />
                    </a>
                </div>


                <div className="ads-icons-row">

                    <div className="ads-icon-box">
                        <TbDeviceMobile />
                        <span>iPhone</span>
                    </div>

                    <div className="ads-icon-box">
                        <TbDeviceTablet />
                        <span>iPad</span>
                    </div>

                    <div className="ads-icon-box">
                        <TbDeviceLaptop />
                        <span>Mac e Windows</span>
                    </div>


                    <div className="ads-icon-box">
                        <TbBrandAndroid />
                        <span>Android</span>
                    </div>

                    <div className="ads-icon-box">
                        <TbWorld />
                        <span>Web</span>
                    </div>

                </div>
            </section>




            <SocialSection />
        </div>
    );
}
