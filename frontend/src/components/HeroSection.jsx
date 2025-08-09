import React, { useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { mockRegister } from '../mock';

const HeroSection = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        heroRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-background" ref={heroRef}>
        <div className="hero-grid"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles className="sparkles-icon" size={16} />
            <span>Plataforma de Negócios #1 do Brasil</span>
          </div>
          
          <h1 className="hero-title">
            Transforme sua empresa com nossa 
            <span className="gradient-text"> plataforma inovadora!</span>
          </h1>
          
          <p className="hero-subtitle">
            Descubra uma nova maneira de alcançar seus objetivos empresariais 
            com facilidade e eficiência. Conecte-se, mapeie oportunidades e cresça.
          </p>
          
          <div className="hero-cta">
            <Button 
              className="btn-cta-primary" 
              size="lg"
              onClick={mockRegister}
            >
              Comece Agora Gratuitamente
              <ArrowRight className="ml-2" size={20} />
            </Button>
            
            <p className="hero-stats">
              <span className="stat-number">10.000+</span> empresas conectadas em todo o Brasil
            </p>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="platform-preview">
            <div className="preview-header">
              <div className="preview-dots">
                <span></span><span></span><span></span>
              </div>
              <div className="preview-title">Koletividade Business</div>
            </div>
            <div className="preview-content">
              <div className="preview-stats">
                <div className="stat-card">
                  <span className="stat-label">Conexões Ativas</span>
                  <span className="stat-value">2,847</span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Negócios Gerados</span>
                  <span className="stat-value">R$ 15.2M</span>
                </div>
              </div>
              <div className="preview-chart"></div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={`particle particle-${i}`} />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;