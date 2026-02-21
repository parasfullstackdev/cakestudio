import React, { useRef } from 'react';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { ImageRounded } from '../ui/ImageRounded';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleAreaRef = useRef<HTMLDivElement>(null);
  const gridAreaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Page load animation (Staggered fade-up)
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } });
    
    // Select the direct children we want to stagger from the title area
    if (titleAreaRef.current && gridAreaRef.current) {
      const titleChildren = Array.from(titleAreaRef.current.children);
      const gridChildren = Array.from(gridAreaRef.current.children);
      
      const elementsToAnimate = [...titleChildren, ...gridChildren];
      
      gsap.set(elementsToAnimate, { opacity: 0, y: 24 });
      
      tl.to(elementsToAnimate, {
        opacity: 1,
        y: 0,
        stagger: 0.15,
      });
    }

    // Parallax Background
    if (bgRef.current && containerRef.current) {
      gsap.to(bgRef.current, {
        y: () => window.innerHeight * 0.3, // moving at 0.3x scroll distance roughly
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative bg-bakery-altCream pt-32 lg:pt-40 pb-12 lg:pb-20 overflow-hidden">
      {/* Hero Parallax Background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-5 will-change-transform"
      >
        <img 
          src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=2000&auto=format&fit=crop" 
          alt="Decorative Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <Container className="relative z-10">
        {/* Main Title Area */}
        <div 
          ref={titleAreaRef}
          className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8"
        >
          <div>
            <SectionTitle as="h1" className="text-[100px] md:text-[160px] lg:text-[220px] leading-none mb-[-10px] md:mb-[-20px] tracking-tight">
              Cake studio
            </SectionTitle>
          </div>
          <div className="pb-4 lg:pb-8 flex-shrink-0">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-bakery-brown leading-snug">
              Artisanal Bakery<br />& Bakehouse
            </h2>
          </div>
        </div>

        {/* Feature Grid */}
        <div 
          ref={gridAreaRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Iced Coffee -> Aesthetic Cake Slice */}
          <div className="bg-[#EAE4DC] rounded-[2rem] p-6 flex items-center justify-center aspect-[4/5] relative overflow-hidden">
             <ImageRounded 
               src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop" 
               alt="Aesthetic Cake Slice"
               className="object-cover w-full h-full absolute inset-0"
               wrapperClassName="w-full h-full absolute inset-0 rounded-none"
             />
             {/* Pink Top sticker overlay approx */}
             <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 bg-bakery-pink rounded-full flex flex-col items-center justify-center text-bakery-brown text-xs font-serif text-center p-2 shadow-sm border border-bakery-brown/10 z-10 transform -rotate-12">
               <span>Artisanal</span>
               <span className="font-bold border-y border-bakery-brown/30 my-1 py-1 w-full">Cold & Fresh</span>
               <span>Bakehouse</span>
             </div>
          </div>

          {/* Pastry -> Pink Cake */}
          <div className="rounded-[2rem] aspect-[4/5] overflow-hidden">
            <ImageRounded 
              src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop" 
              alt="Aesthetic Pink Cake"
              className="object-cover w-full h-full"
              wrapperClassName="w-full h-full rounded-none"
            />
          </div>

          {/* Explore Block */}
          <div className="bg-[#4A2B23] rounded-[2rem] aspect-[4/5] flex flex-col items-center justify-center p-8 relative">
            <Button variant="secondary" className="mb-auto mt-8" onClick={() => window.location.href='/menu'}>Explore Menu</Button>
            <address className="mt-auto self-start text-bakery-lightBrown text-xs font-serif italic not-italic text-left leading-relaxed uppercase tracking-wide">
              APPROCH ROAD NEAR BALJI HOSPTIAL<br/>
              UKLANA MANDI HISAR<br/>
              HARYANA 125113
            </address>
          </div>

          {/* Window View -> Cupcakes */}
          <div className="rounded-[2rem] aspect-[4/5] overflow-hidden">
            <ImageRounded 
              src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800&auto=format&fit=crop" 
              alt="Aesthetic Cupcakes"
              className="object-cover w-full h-full"
              wrapperClassName="w-full h-full rounded-none"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
