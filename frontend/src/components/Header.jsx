import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { mockLogin, mockRegister } from '../mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="logo">
          <div className="logo-placeholder">
            <span style={{ color: '#13437e' }}>Koletividade</span>
            <span style={{ color: '#2a56a2' }}>Business</span>
          </div>
        </div>
        
        <nav className={`nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul>
            <li><button onClick={() => scrollToSection('hero')}>Início</button></li>
            <li><button onClick={() => scrollToSection('benefits')}>Benefícios</button></li>
            <li><button onClick={() => scrollToSection('how-it-works')}>Como Funciona</button></li>
            <li><button onClick={() => scrollToSection('testimonials')}>Depoimentos</button></li>
            <li><button onClick={() => scrollToSection('faq')}>FAQ</button></li>
          </ul>
          <div className="mobile-actions">
            <Button variant="outline" onClick={mockLogin}>Login</Button>
            <Button className="btn-primary" onClick={mockRegister}>Cadastro</Button>
          </div>
        </nav>
        
        <div className="header-actions desktop-only">
          <Button variant="outline" onClick={mockLogin}>Login</Button>
          <Button className="btn-primary" onClick={mockRegister}>Cadastro</Button>
        </div>
        
        <button 
          className="hamburger-menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;