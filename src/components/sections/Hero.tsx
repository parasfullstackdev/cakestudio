import React from 'react';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { ImageRounded } from '../ui/ImageRounded';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  // To make it move at 0.7x speed relative to the page, we translate it down by 0.3x the scroll distance
  const backgroundY = useTransform(scrollY, value => value * 0.3);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const
      }
    }
  };

  return (
    <section className="relative bg-bakery-altCream pt-32 lg:pt-40 pb-12 lg:pb-20 overflow-hidden">
      {/* Hero Parallax Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 pointer-events-none opacity-5 will-change-transform"
      >
        <img 
          src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=2000&auto=format&fit=crop" 
          alt="Decorative Background" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <Container className="relative z-10">
        {/* Main Title Area */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8"
        >
          <motion.div variants={itemVariants}>
            <SectionTitle as="h1" className="text-[100px] md:text-[160px] lg:text-[220px] leading-none mb-[-10px] md:mb-[-20px] tracking-tight">
              Cake studio
            </SectionTitle>
          </motion.div>
          <motion.div variants={itemVariants} className="pb-4 lg:pb-8 flex-shrink-0">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-bakery-brown leading-snug">
              Artisanal Bakery<br />& Bakehouse
            </h2>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Iced Coffee -> Aesthetic Cake Slice */}
          <motion.div variants={itemVariants} className="bg-[#EAE4DC] rounded-[2rem] p-6 flex items-center justify-center aspect-[4/5] relative overflow-hidden">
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
          </motion.div>

          {/* Pastry -> Pink Cake */}
          <motion.div variants={itemVariants} className="rounded-[2rem] aspect-[4/5] overflow-hidden">
            <ImageRounded 
              src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop" 
              alt="Aesthetic Pink Cake"
              className="object-cover w-full h-full"
              wrapperClassName="w-full h-full rounded-none"
            />
          </motion.div>

          {/* Explore Block */}
          <motion.div variants={itemVariants} className="bg-[#4A2B23] rounded-[2rem] aspect-[4/5] flex flex-col items-center justify-center p-8 relative">
            <Button variant="secondary" className="mb-auto mt-8">Explore Menu</Button>
            <address className="mt-auto self-start text-bakery-lightBrown text-xs font-serif italic not-italic text-left leading-relaxed uppercase tracking-wide">
              APPROCH ROAD NEAR BALJI HOSPTIAL<br/>
              UKLANA MANDI HISAR<br/>
              HARYANA 125113
            </address>
          </motion.div>

          {/* Window View -> Cupcakes */}
          <motion.div variants={itemVariants} className="rounded-[2rem] aspect-[4/5] overflow-hidden">
            <ImageRounded 
              src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800&auto=format&fit=crop" 
              alt="Aesthetic Cupcakes"
              className="object-cover w-full h-full"
              wrapperClassName="w-full h-full rounded-none"
            />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};
