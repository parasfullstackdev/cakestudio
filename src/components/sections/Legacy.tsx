import React from 'react';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../ui/ScrollReveal';
import { CakeScene } from '../3d/CakeScene';

export const Legacy: React.FC = () => {
  return (
    <section className="relative flex items-center min-h-[500px] overflow-hidden bg-bakery-darkerBrown">
      
      {/* Interactive 3D Cake Scene */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <CakeScene />
      </div>

      {/* Floating Card Content */}
      <Container className="relative z-10 w-full flex justify-end py-12 md:py-16">
        <ScrollReveal>
          {/* The Short Padded Card */}
          <div className="bg-bakery-pink p-8 md:p-10 rounded-[1.5rem] w-full max-w-[420px] shadow-2xl hover:-translate-y-[6px] hover:scale-[1.02] hover:shadow-xl transition-all duration-[300ms] ease-out">
            <SectionTitle as="h2" className="text-bakery-brown text-5xl md:text-6xl lg:text-6xl mb-6 leading-tight">
              A Legacy,<br/>Baked Fresh
            </SectionTitle>
            <p className="text-bakery-brown/80 font-sans text-base md:text-lg leading-relaxed mb-8">
              We believe the best things in life are simple, warm, and made by hand. With recipes passed down through three generations and a passion for the finest local ingredients, we craft bespoke cakes and sweet treats that feel like coming home.
            </p>
            <Link to="/menu">
              <Button variant="dark" className="h-[48px] px-8 text-sm">Explore Menu</Button>
            </Link>
          </div>
        </ScrollReveal>
      </Container>
      
    </section>
  );
};
