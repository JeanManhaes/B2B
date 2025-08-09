import React, { useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { mockSteps, mockRegister } from '../mock';

const HowItWorksSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in');
            }, index * 200);
          }
        });
      },
      { threshold: 0.1 }
    );

    const steps = sectionRef.current?.querySelectorAll('.step-card');
    steps?.forEach((step) => observer.observe(step));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="how-it-works-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Como Funciona a <span className="gradient-text">Plataforma?</span>
          </h2>
          <p className="section-description">
            Descubra o fluxo simples e eficiente para se conectar e prosperar:
          </p>
        </div>
        
        <div className="steps-container">
          <div className="steps-line"></div>
          <div className="steps-grid">
            {mockSteps.map((step, index) => (
              <div key={step.id} className="step-card" data-step={index + 1}>
                <div className="step-number">
                  <span>{step.number}</span>
                  <div className="step-connector"></div>
                </div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                  <div className="step-check">
                    <CheckCircle size={20} />
                  </div>
                </div>
                <div className="step-hover-effect"></div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="steps-cta">
          <Button 
            className="btn-primary-large" 
            size="lg"
            onClick={mockRegister}
          >
            Comece a Conectar Agora!
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;