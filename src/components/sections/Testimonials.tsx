import React, { useRef, useState, useEffect } from 'react';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { motion, useScroll, useTransform, cubicBezier } from 'framer-motion';
import { ScrollReveal } from '../ui/ScrollReveal';

const testimonials = [
  {
    text: "A truly magical spot. The customized cakes are out of this world, and the staff feels like family. This is exactly what our neighborhood needed for every celebration.",
    name: "Rahul Sharma",
    color: "bg-bakery-cream",
  },
  {
    text: "The best chocolate truffle cake I've ever had! You can taste the quality and the love that goes into everything they bake. My birthday was made extra special.",
    name: "Priya Patel",
    color: "bg-[#FFE5B4]",
  },
  {
    text: "Every morning I stop by for a fresh croissant and a warm smile. This bakery is the heart of our community. Everything is consistently perfect.",
    name: "Sarah Jenkins",
    color: "bg-bakery-cream",
  }
];

const customEase = cubicBezier(0.22, 1, 0.36, 1);
const easeArray = [customEase, customEase];

const CardContent = ({ item }: { item: typeof testimonials[0] }) => (
  <>
    <blockquote className="font-serif italic text-lg md:text-xl text-bakery-brown leading-relaxed mb-6">
      "{item.text}"
    </blockquote>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-bakery-pink rounded-full flex-shrink-0"></div>
      <div>
        <cite className="not-italic font-sans text-sm text-bakery-brown/70 block uppercase tracking-wider">
          {item.name}
        </cite>
        <div className="flex gap-1 mt-1 text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  </>
);

const DesktopCard = ({ item, index, sectionProgress }: any) => {
  const dStart = index * 0.08;
  const dMid = dStart + 0.5;
  const dEnd = dStart + 1;
  
  const x = useTransform(sectionProgress, [dStart, dMid, dEnd], [120, 40, 0], { ease: easeArray });
  const opacity = useTransform(sectionProgress, [dStart, dMid, dEnd], [0, 0.6, 1], { ease: easeArray });

  return (
    <motion.div
      style={{ x, opacity }}
      className={`w-full max-w-[320px] p-6 rounded-[20px] ${item.color} shadow-soft flex-shrink-0`}
    >
      <CardContent item={item} />
    </motion.div>
  );
};

const MobileCard = ({ item }: any) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 85%", "center 50%"]
  });

  const x = useTransform(scrollYProgress, [0, 0.5, 1], [80, 30, 0], { ease: easeArray });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.6, 1], { ease: easeArray });

  return (
    <motion.div
      ref={cardRef}
      style={{ x, opacity }}
      className={`w-full p-6 rounded-[20px] ${item.color} shadow-soft flex-shrink-0`}
    >
      <CardContent item={item} />
    </motion.div>
  );
};

export const Testimonials: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "center 50%"]
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize(); // Initialize on client
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section ref={sectionRef} className="bg-bakery-pink py-16 md:py-20 lg:py-24 overflow-hidden">
      <Container className="flex flex-col items-center">
        
        {/* Heading */}
        <div className="w-full text-center mb-12">
          <ScrollReveal>
            <SectionTitle as="h2" className="text-5xl md:text-7xl lg:text-8xl leading-none">
              From Our<br className="md:hidden" /> Neighbors
            </SectionTitle>
          </ScrollReveal>
        </div>

        {/* Testimonial Cards */}
        <div className={`flex ${isMobile ? 'flex-col gap-6' : 'flex-row justify-center gap-8'} w-full max-w-7xl`}>
          {testimonials.map((item, index) => 
            isMobile ? (
              <MobileCard key={index} item={item} />
            ) : (
              <DesktopCard key={index} item={item} index={index} sectionProgress={scrollYProgress} />
            )
          )}
        </div>

      </Container>
    </section>
  );
};
