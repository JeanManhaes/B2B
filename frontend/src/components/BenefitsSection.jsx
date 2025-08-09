import React, { useEffect, useRef } from 'react';
import { Zap, TrendingUp, HeartHandshake, Rocket } from 'lucide-react';
import { mockBenefits } from '../mock';

const BenefitsSection = () => {
  const sectionRef = useRef(null);

  const getIcon = (index) => {
    const icons = [Zap, TrendingUp, HeartHandshake, Rocket];
    const IconComponent = icons[index];
    return <IconComponent size={32} />;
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

    const cards = sectionRef.current?.querySelectorAll('.benefit-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="benefits" className="benefits-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Por que escolher a nossa <span className="gradient-text">solução?</span>
          </h2>
          <p className="section-description">
            Nossa plataforma oferece os benefícios essenciais para você se destacar 
            e otimizar seu tempo no mundo dos negócios.
          </p>
        </div>
        
        <div className="benefits-grid">
          {mockBenefits.map((benefit, index) => (
            <div 
              key={benefit.id} 
              className="benefit-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="benefit-icon">
                {getIcon(index)}
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
              <div className="benefit-glow"></div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="floating-elements">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>
    </section>
  );
};

export default BenefitsSection;