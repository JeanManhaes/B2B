import React, { useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Check, ArrowRight, Map, Users, FileText, Zap } from 'lucide-react';
import { mockFeatures } from '../mock';

const MappingSection = () => {
  const sectionRef = useRef(null);

  const getFeatureIcon = (index) => {
    const icons = [Map, Users, FileText, Zap];
    const IconComponent = icons[index];
    return <IconComponent size={20} />;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.feature-item, .mapping-image');
    elements?.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="mapping-section" ref={sectionRef}>
      <div className="container">
        <div className="mapping-content">
          <div className="mapping-text">
            <h2 className="section-title">
              Recursos <span className="gradient-text">Poderosos</span> ao Seu Alcance
            </h2>
            <p className="section-description">
              Nossa plataforma oferece uma gama completa de funcionalidades projetadas 
              para otimizar suas tarefas diárias e impulsionar seus resultados. 
              Veja o que você pode fazer:
            </p>
            
            <div className="features-list">
              {mockFeatures.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-icon">
                    <Check size={16} />
                  </div>
                  <div className="feature-content">
                    <div className="feature-icon-main">
                      {getFeatureIcon(index)}
                    </div>
                    <span className="feature-text">{feature}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="btn-secondary-outline" size="lg">
              Saiba Mais Sobre os Recursos
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
          
          <div className="mapping-image">
            <div className="platform-mockup">
              <div className="mockup-header">
                <div className="mockup-controls">
                  <span></span><span></span><span></span>
                </div>
                <div className="mockup-title">Dashboard - Koletividade Business</div>
              </div>
              <div className="mockup-content">
                <div className="mockup-sidebar">
                  <div className="sidebar-item active">
                    <Map size={16} />
                    <span>Mapeamento</span>
                  </div>
                  <div className="sidebar-item">
                    <Users size={16} />
                    <span>Conexões</span>
                  </div>
                  <div className="sidebar-item">
                    <FileText size={16} />
                    <span>Relatórios</span>
                  </div>
                </div>
                <div className="mockup-main">
                  <div className="chart-area">
                    <div className="chart-bars">
                      <div className="bar" style={{ height: '60%' }}></div>
                      <div className="bar" style={{ height: '80%' }}></div>
                      <div className="bar" style={{ height: '45%' }}></div>
                      <div className="bar" style={{ height: '90%' }}></div>
                      <div className="bar" style={{ height: '70%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MappingSection;