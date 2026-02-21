import React, { useState, useRef, useEffect } from 'react';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import gsap from 'gsap';

interface MenuItemProps {
  title: string;
  price: string;
  description: string;
  image: string;
  onClick: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ title, price, description, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full text-left flex flex-col gap-2 mb-8 group hover:bg-bakery-brown/5 p-4 -mx-4 rounded-xl transition-colors duration-300"
  >
    <div className="flex justify-between items-baseline border-b border-bakery-brown/10 pb-2 w-full">
      <h4 className="font-serif font-bold text-xl group-hover:text-bakery-pink transition-colors">{title}</h4>
      <span className="font-serif text-sm">{price}</span>
    </div>
    <p className="font-serif italic text-sm text-bakery-brown/70 leading-relaxed max-w-[85%]">{description}</p>
  </button>
);

export const DetailedMenu: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<{ title: string; price: string; description: string; image: string } | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
      // Animate in
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.fromTo(contentRef.current, { opacity: 0, y: 50, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out', delay: 0.1 });
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedItem]);

  const closeModal = () => {
    if (!selectedItem) return;
    
    // Animate out
    gsap.to(contentRef.current, { opacity: 0, y: 20, scale: 0.95, duration: 0.3, ease: 'power2.in' });
    gsap.to(overlayRef.current, { 
      opacity: 0, 
      duration: 0.3, 
      ease: 'power2.in',
      delay: 0.1,
      onComplete: () => setSelectedItem(null) 
    });
  };

  return (
    <section className="bg-bakery-pink pt-32 lg:pt-40 pb-32" id="menu">
      <Container>
        {/* Header */}
        <ScrollReveal className="flex flex-col md:flex-row gap-12 justify-between items-end mb-24 max-w-5xl">
          <SectionTitle as="h2" className="text-[100px] md:text-[140px] lg:text-[180px] leading-[0.8] mb-[-20px] shrink-0">
            Our Daily<br/>Menu
          </SectionTitle>
          <p className="font-serif text-xl md:text-2xl text-bakery-brown leading-relaxed max-w-[400px]">
            Everything is crafted here in our kitchen from scratch, using local ingredients wherever possible. We hope you enjoy it.
          </p>
        </ScrollReveal>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-8">
            <ScrollReveal className="bg-bakery-cream rounded-[2rem] p-5 shadow-soft hover:-translate-y-[6px] hover:scale-[1.02] hover:shadow-xl transition-all duration-[300ms] ease-out">
              <h3 className="font-serif text-4xl lg:text-5xl mb-4">Signature Cakes</h3>
              <p className="font-serif italic text-bakery-brown/80 mb-10 text-lg border-b border-bakery-brown/10 pb-8">
                Our take on classic celebrations, handcrafted over three days for exceptional flavour and texture.
              </p>
              
              <MenuItem 
                title="Classic Chocolate Truffle" 
                price="₹4500" 
                description="Made with premium dark Valrhona chocolate, this cake is dense, moist, and deeply satisfying." 
                image="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Classic Chocolate Truffle", price: "₹4500", description: "Made with premium dark Valrhona chocolate, this cake is dense, moist, and deeply satisfying.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop" })}
              />
              <MenuItem 
                title="Red Velvet Dream" 
                price="₹5500" 
                description="Our signature red velvet sponge wrapped in a smooth, rich cream cheese frosting." 
                image="https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Red Velvet Dream", price: "₹5500", description: "Our signature red velvet sponge wrapped in a smooth, rich cream cheese frosting.", image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=800&auto=format&fit=crop" })}
              />
              <MenuItem 
                title="Almond Praline Cake" 
                price="₹6500" 
                description="Filled with a generous layer of house-made almond frangipane, topped with toasted almonds and caramel." 
                image="https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Almond Praline Cake", price: "₹6500", description: "Filled with a generous layer of house-made almond frangipane, topped with toasted almonds and caramel.", image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop" })}
              />
              <MenuItem 
                title="Seasonal Berry Vanilla" 
                price="₹6000" 
                description="A rotating special featuring the best fruit from the local market, nestled in light vanilla bean buttercream." 
                image="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Seasonal Berry Vanilla", price: "₹6000", description: "A rotating special featuring the best fruit from the local market, nestled in light vanilla bean buttercream.", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=800&auto=format&fit=crop" })}
              />
              <MenuItem 
                title="Cardamom Caramel Crunch" 
                price="₹5500" 
                description="Soft, pillowy sponge layered with aromatic cardamom cream and crunchy salted caramel." 
                image="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Cardamom Caramel Crunch", price: "₹5500", description: "Soft, pillowy sponge layered with aromatic cardamom cream and crunchy salted caramel.", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800&auto=format&fit=crop" })}
              />
            </ScrollReveal>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-8">
            <ScrollReveal className="bg-bakery-cream rounded-[2rem] p-5 shadow-soft hover:-translate-y-[6px] hover:scale-[1.02] hover:shadow-xl transition-all duration-[300ms] ease-out">
              <h3 className="font-serif text-4xl lg:text-5xl mb-4">Petite Treats & Tarts</h3>
              <p className="font-serif italic text-bakery-brown/80 mb-10 text-lg border-b border-bakery-brown/10 pb-8">
                Delicate, bite-sized perfections. Available after 9 AM until sold out.
              </p>
              
              <MenuItem 
                title="Classic Lemon Tart" 
                price="₹750" 
                description="Our signature tart. A beautiful crisp shell filled with zesty, bright lemon curd. Perfect for everything." 
                image="https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Classic Lemon Tart", price: "₹750", description: "Our signature tart. A beautiful crisp shell filled with zesty, bright lemon curd. Perfect for everything.", image: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop" })}
              />
              <MenuItem 
                title="Matcha White Chocolate Cupcake" 
                price="₹450" 
                description="A hearty and wholesome cupcake packed with premium matcha powder and topped with a swirl of white chocolate ganache." 
                image="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Matcha White Chocolate Cupcake", price: "₹450", description: "A hearty and wholesome cupcake packed with premium matcha powder and topped with a swirl of white chocolate ganache.", image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop" })}
              />
              <MenuItem 
                title="Basque Burnt Cheesecake Slice" 
                price="₹800" 
                description="A soft, creamy center with the signature caramelized top. Makes for the ultimate dessert experience." 
                image="https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Basque Burnt Cheesecake Slice", price: "₹800", description: "A soft, creamy center with the signature caramelized top. Makes for the ultimate dessert experience.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop" })}
              />
            </ScrollReveal>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-8">
            <ScrollReveal className="bg-bakery-cream rounded-[2rem] p-5 shadow-soft hover:-translate-y-[6px] hover:scale-[1.02] hover:shadow-xl transition-all duration-[300ms] ease-out">
               <h3 className="font-serif text-4xl lg:text-5xl mb-4">Coffee & Beverages</h3>
               <p className="font-serif italic text-bakery-brown/80 text-lg border-b border-bakery-brown/10 pb-8 mb-10">
                Brewed with care to start your day right.
               </p>
               
               <MenuItem 
                title="Freshly Brewed Tea" 
                price="₹300" 
                description="Our signature house blend of organic black tea leaves, brewed fresh every morning." 
                image="https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Freshly Brewed Tea", price: "₹300", description: "Our signature house blend of organic black tea leaves, brewed fresh every morning.", image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800&auto=format&fit=crop" })}
              />
               <MenuItem 
                title="Cold Brew Iced Coffee" 
                price="₹350" 
                description="Smooth, slow-steeped iced coffee for a refreshing caffeine kick." 
                image="https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop"
                onClick={() => setSelectedItem({ title: "Cold Brew Iced Coffee", price: "₹350", description: "Smooth, slow-steeped iced coffee for a refreshing caffeine kick.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop" })}
              />
            </ScrollReveal>
          </div>

        </div>
      </Container>

      {/* Modal Overlay */}
      {selectedItem && (
        <div 
          ref={overlayRef}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm opacity-0"
          onClick={closeModal}
        >
          {/* Modal Content */}
          <div 
            ref={contentRef}
            className="bg-bakery-cream rounded-[24px] w-full max-w-2xl overflow-hidden shadow-2xl relative opacity-0 flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-bakery-cream/80 backdrop-blur rounded-full flex items-center justify-center text-bakery-brown hover:bg-bakery-pink transition-colors"
              aria-label="Close"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Image Section */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto h-64 md:h-auto shrink-0">
              <img 
                src={selectedItem.image} 
                alt={selectedItem.title} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Section */}
            <div className="p-8 md:p-10 flex flex-col justify-center overflow-y-auto">
              <div className="flex justify-between items-baseline mb-4">
                <h3 className="font-serif text-3xl md:text-4xl text-bakery-brown">{selectedItem.title}</h3>
              </div>
              <div className="text-bakery-pink font-serif text-2xl font-bold mb-6">
                {selectedItem.price}
              </div>
              <p className="font-serif italic text-lg text-bakery-brown/80 leading-relaxed mb-8">
                {selectedItem.description}
              </p>
              
              <button 
                className="mt-auto bg-bakery-brown text-bakery-cream rounded-full py-4 px-6 font-sans font-medium hover:brightness-90 transition-all w-full"
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
