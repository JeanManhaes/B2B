import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { mockTestimonials } from '../mock';

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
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

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % mockTestimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + mockTestimonials.length) % mockTestimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(nextSlide, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="testimonials-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            O que nossos <span className="gradient-text">clientes dizem</span>
          </h2>
          <p className="section-description">
            Descubra como a Koletividade Business está gerando novas oportunidades 
            e otimizando negócios para empresas como a sua.
          </p>
        </div>
        
        <div className="testimonials-container">
          <button 
            className="testimonial-nav prev" 
            onClick={prevSlide}
            aria-label="Depoimento anterior"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="testimonials-slider">
            <div 
              className="testimonials-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {mockTestimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-quote">
                    <Quote className="quote-icon" size={32} />
                  </div>
                  
                  <div className="testimonial-stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="star filled" size={16} />
                    ))}
                  </div>
                  
                  <p className="testimonial-content">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="testimonial-author">
                    <div className="author-avatar">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="author-info">
                      <h4 className="author-name">{testimonial.name}</h4>
                      <p className="author-role">{testimonial.role}</p>
                      <p className="author-company">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            className="testimonial-nav next" 
            onClick={nextSlide}
            aria-label="Próximo depoimento"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        
        <div className="testimonials-dots">
          {mockTestimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Ir para depoimento ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;