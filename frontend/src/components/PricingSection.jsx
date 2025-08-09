import React, { useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { mockPricingFeatures, mockSubscribe } from '../mock';

const PricingSection = () => {
  const sectionRef = useRef(null);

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

    const pricingCard = sectionRef.current?.querySelector('.pricing-card');
    if (pricingCard) observer.observe(pricingCard);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" className="pricing-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Seu Acesso Completo à 
            <span className="gradient-text"> Koletividade Business!</span>
          </h2>
          <p className="section-description">
            Invista na sua visibilidade e descubra um mundo de oportunidades 
            com nosso plano exclusivo.
          </p>
        </div>
        
        <div className="pricing-container">
          <div className="pricing-card">
            <div className="pricing-header">
              <div className="plan-badge">
                <Sparkles size={16} />
                <span>Mais Popular</span>
              </div>
              <h3 className="plan-title">Plano Koletividade Business</h3>
              <div className="plan-price">
                <span className="currency">R$</span>
                <span className="amount">1.200</span>
                <span className="period">/anual</span>
              </div>
              <div className="price-note">
                Aproximadamente R$ 100/mês
              </div>
            </div>
            
            <div className="pricing-features">
              <h4 className="features-title">Incluído no plano:</h4>
              <ul className="features-list">
                {mockPricingFeatures.map((feature, index) => (
                  <li key={index} className="feature-item">
                    <div className="feature-check">
                      <Check size={18} />
                    </div>
                    <span className="feature-text">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pricing-cta">
              <Button 
                className="btn-pricing-primary" 
                size="lg"
                onClick={mockSubscribe}
              >
                Assinar Agora
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <p className="pricing-guarantee">
                ✅ Garantia de 30 dias ou seu dinheiro de volta
              </p>
            </div>
            
            <div className="pricing-glow"></div>
          </div>
          
          <div className="pricing-benefits">
            <div className="benefit-highlight">
              <h4>🎯 Cadastro Gratuito</h4>
              <p>Comece sem custos e teste nossa plataforma</p>
            </div>
            <div className="benefit-highlight">
              <h4>📊 ROI Comprovado</h4>
              <p>Clientes recuperam o investimento em menos de 3 meses</p>
            </div>
            <div className="benefit-highlight">
              <h4>🚀 Crescimento Acelerado</h4>
              <p>Acelere suas conexões de negócio em 10x</p>
            </div>
          </div>
        </div>
        
        <p className="pricing-note">
          Preços sujeitos a alteração. Consulte nossos termos de serviço.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;