import React from 'react';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Button } from '../ui/Button';

export const JoinTheNeighborhood: React.FC = () => {
  return (
    <section className="bg-bakery-altCream py-16 md:py-20 lg:py-24 border-t border-bakery-brown/5">
      <Container>
        <ScrollReveal className="max-w-[520px] mx-auto md:ml-0 md:max-w-none">
          {/* Header */}
          <SectionTitle as="h2" className="text-[80px] md:text-[120px] lg:text-[140px] leading-[0.85] text-bakery-brown mb-12">
            Join The<br/>Neighborhood
          </SectionTitle>

          {/* Subtext */}
          <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-bakery-brown max-w-4xl mb-16 leading-relaxed">
            Be the first to know about new seasonal treats, upcoming workshops, and our weekly cake schedule. We love sharing our passion for baking with our community—sign up today to hear about exclusive neighborhood events and get a complimentary cupcake on your next visit!
          </p>

          {/* Form */}
          <form className="w-full max-w-[520px]" onSubmit={(e) => e.preventDefault()}>
             <label htmlFor="email" className="block text-sm font-sans font-medium text-bakery-brown mb-4">
               Email *
             </label>
             <input 
               type="email" 
               id="email" 
               required
               className="w-full h-[52px] px-4 bg-transparent border border-bakery-brown rounded-xl focus:outline-none focus:ring-2 focus:ring-bakery-brown/20 transition-shadow mb-6"
             />
             <Button variant="dark" type="submit" className="w-full h-[52px] rounded-xl text-lg">
               Submit
             </Button>
          </form>
        </ScrollReveal>
      </Container>
    </section>
  );
};
