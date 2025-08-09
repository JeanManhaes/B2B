import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { mockFAQs } from '../mock';

const FAQSection = () => {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Perguntas <span className="gradient-text">Frequentes</span>
          </h2>
          <p className="section-description">
            Tem dúvidas? Encontre as respostas para as perguntas mais comuns aqui.
          </p>
        </div>
        
        <div className="faq-container">
          <div className="faq-list">
            {mockFAQs.map((faq) => (
              <div 
                key={faq.id} 
                className={`faq-item ${openItems.has(faq.id) ? 'open' : ''}`}
              >
                <button 
                  className="faq-question"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={openItems.has(faq.id)}
                >
                  <span className="question-text">{faq.question}</span>
                  <span className="question-icon">
                    {openItems.has(faq.id) ? (
                      <Minus size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </span>
                </button>
                
                <div className="faq-answer">
                  <div className="answer-content">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="faq-contact">
            <div className="contact-card">
              <h3>Ainda tem dúvidas?</h3>
              <p>Nossa equipe de suporte está pronta para ajudar você.</p>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-label">Email:</span>
                  <a href="mailto:contato@koletividade.com.br">
                    contato@koletividade.com.br
                  </a>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Telefone:</span>
                  <a href="tel:+5524988324763">
                    (24) 98832-4763
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;