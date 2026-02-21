import React, { useState, useEffect } from 'react';
import { Container } from '../ui/Container';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 w-full z-50 px-4 pt-4 md:px-8 md:pt-6 pointer-events-none">
      <header 
        className={`h-20 rounded-[2rem] md:rounded-full max-w-[1400px] mx-auto pointer-events-auto transition-all duration-[400ms] ease-out ${
          scrolled ? 'bg-bakery-cream shadow-soft' : 'bg-transparent shadow-none'
        }`}
      >
        <Container className="h-full flex items-center justify-between px-6 w-full">
          <Link to="/" className="flex items-center">
            {/* Logo Icon Placeholder */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 10C5 7.79086 6.79086 6 9 6H15C17.2091 6 19 7.79086 19 10V18C19 19.1046 18.1046 20 17 20H7C5.89543 20 5 19.1046 5 18V10Z" fill="#4A2B23"/>
              <path d="M7 6C7 4.34315 8.34315 3 10 3H14C15.6569 3 17 4.34315 17 6" stroke="#4A2B23" strokeWidth="2"/>
            </svg>
          </Link>
          
          <div className="flex items-center gap-8">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-bakery-brown font-serif text-lg">
              <Link to="/#story" className="hover:opacity-70 transition-opacity">Our Story</Link>
              <Link to="/menu" className="hover:opacity-70 transition-opacity">Our Menu</Link>
            </nav>
            {/* Mobile Menu Link (Only visible on small screens) */}
            <Link to="/menu" className="md:hidden text-bakery-brown font-serif text-lg hover:opacity-70 transition-opacity">
              Menu
            </Link>

            {/* Visit Us CTA (Hidden on mobile) */}
            <Link to="/#visit" className="hidden md:flex bg-bakery-brown text-bakery-cream h-[44px] px-6 rounded-full items-center justify-center font-sans font-medium transition-all duration-[250ms] hover:brightness-90">
              Visit Us
            </Link>
          </div>
        </Container>
      </header>
    </div>
  );
};
