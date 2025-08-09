import React from 'react';
import { Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="footer-logo">
                <span style={{ color: '#13437e' }}>Koletividade</span>
                <span style={{ color: '#2a56a2' }}>Business</span>
              </div>
              <p className="footer-description">
                Conectamos empresas, geramos oportunidades e impulsionamos o crescimento 
                do seu negócio através da nossa plataforma inovadora de networking empresarial.
              </p>
              <div className="social-links">
                <a 
                  href="https://www.instagram.com/koletividade" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://www.linkedin.com/company/koletividade" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
            
            <div className="footer-grid">
              <div className="footer-col">
                <h3 className="footer-title">Navegação</h3>
                <ul className="footer-links">
                  <li><button onClick={() => scrollToSection('hero')}>Início</button></li>
                  <li><button onClick={() => scrollToSection('benefits')}>Benefícios</button></li>
                  <li><button onClick={() => scrollToSection('how-it-works')}>Como Funciona</button></li>
                  <li><button onClick={() => scrollToSection('testimonials')}>Depoimentos</button></li>
                  <li><button onClick={() => scrollToSection('faq')}>FAQ</button></li>
                </ul>
              </div>
              
              <div className="footer-col">
                <h3 className="footer-title">Plataforma</h3>
                <ul className="footer-links">
                  <li><a href="#cadastro">Cadastro Gratuito</a></li>
                  <li><a href="#planos">Planos e Preços</a></li>
                  <li><a href="#recursos">Recursos</a></li>
                  <li><a href="#suporte">Suporte</a></li>
                </ul>
              </div>
              
              <div className="footer-col">
                <h3 className="footer-title">Contato</h3>
                <div className="contact-info">
                  <div className="contact-item">
                    <Mail size={16} />
                    <a href="mailto:contato@koletividade.com.br">
                      contato@koletividade.com.br
                    </a>
                  </div>
                  <div className="contact-item">
                    <Phone size={16} />
                    <a href="tel:+5524988324763">
                      (24) 98832-4763
                    </a>
                  </div>
                  <div className="contact-item">
                    <MapPin size={16} />
                    <span>Brasil</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              &copy; 2025 Koletividade Business. Todos os direitos reservados.
            </p>
            <div className="footer-links-bottom">
              <a href="#termos">Termos de Uso</a>
              <a href="#privacidade">Política de Privacidade</a>
              <a href="#cookies">Cookies</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-glow"></div>
    </footer>
  );
};

export default Footer;