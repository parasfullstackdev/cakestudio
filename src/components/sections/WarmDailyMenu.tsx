import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';

export const WarmDailyMenu: React.FC = () => {
  return (
    <section className="bg-bakery-cream overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr]">
        
        {/* Left Text Block */}
        <ScrollReveal className="py-16 md:py-20 lg:py-24 px-12 md:px-24 flex items-center justify-center bg-bakery-cream">
          <SectionTitle as="h2" className="text-6xl md:text-[80px] lg:text-[100px] leading-none text-bakery-brown -rotate-2 origin-left">
            Straight<br/>From Our<br/>Ovens
          </SectionTitle>
        </ScrollReveal>

        {/* Right Image & Overlay Menu */}
        <ScrollReveal className="relative aspect-square md:aspect-[4/3] lg:aspect-[16/9]">
          <img 
            src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2000&auto=format&fit=crop" 
            alt="Close up of rustic cake texture"
            className="w-full h-full object-cover"
          />

          {/* Menu Card Overlay */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 md:translate-x-[-20%] lg:translate-x-[-30%] bg-bakery-cream text-bakery-brown p-8 lg:p-12 rounded-lg shadow-2xl rotate-3 max-w-[320px] lg:max-w-[400px] w-full z-10 hover:-translate-y-1 hover:scale-[1.02] transition-transform duration-[300ms] ease-out">
            {/* Oval Sticker */}
            <div className="absolute -top-6 -right-6 lg:-top-8 lg:-right-8 bg-bakery-pink text-bakery-brown font-serif italic text-2xl px-6 py-3 rounded-[100%] shadow-md -rotate-12 border border-bakery-brown/20">
              Warm
            </div>

            <h3 className="font-serif text-4xl mb-8">Our Daily Menu</h3>
            
            <ul className="flex flex-col gap-6 font-serif italic">
              <li className="flex justify-between items-baseline border-b border-bakery-brown/10 pb-2">
                <span>Classic Chocolate Truffle</span>
                <span>₹650</span>
              </li>
              <li className="flex justify-between items-baseline border-b border-bakery-brown/10 pb-2">
                <span>Red Velvet Slice</span>
                <span>₹750</span>
              </li>
              <li className="flex justify-between items-baseline border-b border-bakery-brown/10 pb-2">
                <span>Basque Cheesecake</span>
                <span>₹700</span>
              </li>
              <li className="flex justify-between items-baseline border-b border-bakery-brown/10 pb-2">
                <span>Almond Praline Cake</span>
                <span>₹800</span>
              </li>
              <li className="flex justify-between items-baseline pb-2">
                <span>Freshly Brewed Tea</span>
                <span>₹300</span>
              </li>
            </ul>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
