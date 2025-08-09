import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles, Users, TrendingUp } from 'lucide-react';
import { mockRegister } from '../mock';

const CTASection = () => {
  return (
    <section id="cta-bottom" className="cta-section">
      <div className="cta-background">
        <div className="cta-grid"></div>
        <div className="cta-glow"></div>
      </div>
      
      <div className="container">
        <div className="cta-content">
          <div className="cta-badge">
            <Sparkles size={16} />
            <span>Última Chance</span>
          </div>
          
          <h2 className="cta-title">
            Pronto para começar sua 
            <span className="gradient-text"> jornada de sucesso?</span>
          </h2>
          
          <p className="cta-description">
            Não perca mais tempo! Junte-se a milhares de empresas que já estão 
            transformando suas conexões de negócio e multiplicando suas oportunidades.
          </p>
          
          <div className="cta-stats">
            <div className="stat-item">
              <Users className="stat-icon" size={24} />
              <div className="stat-content">
                <span className="stat-number">10.000+</span>
                <span className="stat-label">Empresas Cadastradas</span>
              </div>
            </div>
            <div className="stat-item">
              <TrendingUp className="stat-icon" size={24} />
              <div className="stat-content">
                <span className="stat-number">300%</span>
                <span className="stat-label">Aumento em Conexões</span>
              </div>
            </div>
          </div>
          
          <div className="cta-actions">
            <Button 
              className="btn-cta-final" 
              size="lg"
              onClick={mockRegister}
            >
              Inscreva-se Gratuitamente!
              <ArrowRight className="ml-2" size={20} />
            </Button>
            
            <p className="cta-guarantee">
              ✅ Sem compromisso • ✅ Cadastro em 2 minutos • ✅ Suporte 24/7
            </p>
          </div>
        </div>
        
        <div className="cta-visual">
          <div className="success-cards">
            <div className="success-card card-1">
              <div className="card-header">
                <div className="card-avatar">BY</div>
                <div className="card-info">
                  <span className="card-name">BY3 Design</span>
                  <span className="card-growth">+150% conexões</span>
                </div>
              </div>
              <div className="card-metric">R$ 85.000</div>
              <div className="card-label">Negócios Gerados</div>
            </div>
            
            <div className="success-card card-2">
              <div className="card-header">
                <div className="card-avatar">TR</div>
                <div className="card-info">
                  <span className="card-name">TrisFX</span>
                  <span className="card-growth">+220% conexões</span>
                </div>
              </div>
              <div className="card-metric">42</div>
              <div className="card-label">Parcerias Ativas</div>
            </div>
            
            <div className="success-card card-3">
              <div className="card-header">
                <div className="card-avatar">PS</div>
                <div className="card-info">
                  <span className="card-name">Prysma Sol.</span>
                  <span className="card-growth">+180% conexões</span>
                </div>
              </div>
              <div className="card-metric">R$ 120.000</div>
              <div className="card-label">ROI Mensal</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="cta-particles">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className={`cta-particle particle-${i}`} />
        ))}
      </div>
    </section>
  );
};

export default CTASection;