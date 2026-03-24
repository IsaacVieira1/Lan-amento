import { FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import "./SocialSection.css"; 

export function SocialSection() {
  return (
    <section className="social-section">
      <h2 className="social-title">Siga-nos nas redes sociais</h2>

      <div className="social-icons">
        <a
          href="https://www.instagram.com/rafacarmonaorg/"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon instagram"
        >
          <FaInstagram />
        </a>

        <a
          href="https://wa.me/+5551994078255"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon whatsapp"
        >
          <FaWhatsapp />
        </a>

        <a
          href="https://www.youtube.com/@rafacarmonadigital4932"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon youtube"
        >
          <FaYoutube />
        </a>
      </div>

      <p className="footer-text">
        Todos os direitos reservados <strong className="PBold">@OiDigitalmedia</strong>
      </p>
    </section>
  );
}

export default SocialSection;
