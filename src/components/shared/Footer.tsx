import React from 'react';
import { Container } from '../ui/Container';
import { ScrollReveal } from '../ui/ScrollReveal';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-bakery-darkerBrown text-bakery-cream pt-16 pb-16">
      <Container>
        <ScrollReveal className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo Column */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-3xl text-bakery-pink">Cake studio</h3>
            <p className="text-bakery-cream/70 text-sm max-w-xs">
              Artisanal Cake Studio crafting bespoke cakes and sweet treats daily.
            </p>
          </div>

          {/* Links Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-semibold uppercase tracking-wider text-sm mb-2 text-bakery-pink">Navigation</h4>
            <a href="#story" className="text-bakery-cream/80 hover:text-bakery-pink transition-colors">Our Story</a>
            <a href="#menu" className="text-bakery-cream/80 hover:text-bakery-pink transition-colors">Our Menu</a>
            <a href="#visit" className="text-bakery-cream/80 hover:text-bakery-pink transition-colors">Visit Us</a>
          </div>

          {/* Hours Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-semibold uppercase tracking-wider text-sm mb-2 text-bakery-pink">Opening Hours</h4>
            <div className="text-bakery-cream/80 flex flex-col gap-2">
              <p>Mon - Fri: 7am - 5pm</p>
              <p>Saturday: 8am - 4pm</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-semibold uppercase tracking-wider text-sm mb-2 text-bakery-pink">Visit Us</h4>
            <address className="not-italic text-bakery-cream/80 flex flex-col gap-2 uppercase text-xs tracking-wider">
              <p>APPROCH ROAD NEAR BALJI HOSPTIAL</p>
              <p>UKLANA MANDI HISAR</p>
              <p>HARYANA 125113</p>
            </address>
          </div>
        </ScrollReveal>
        
        <ScrollReveal className="mt-16 pt-8 border-t border-bakery-cream/10 text-center text-bakery-cream/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Cake studio. Recreated as UI Demo.</p>
        </ScrollReveal>
      </Container>
    </footer>
  );
};
