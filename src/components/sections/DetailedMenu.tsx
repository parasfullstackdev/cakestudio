import React from 'react';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';

interface MenuItemProps {
  title: string;
  price: string;
  description: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ title, price, description }) => (
  <div className="flex flex-col gap-2 mb-8">
    <div className="flex justify-between items-baseline border-b border-bakery-brown/10 pb-2">
      <h4 className="font-serif font-bold text-xl">{title}</h4>
      <span className="font-serif text-sm">{price}</span>
    </div>
    <p className="font-serif italic text-sm text-bakery-brown/70 leading-relaxed max-w-[85%]">{description}</p>
  </div>
);

export const DetailedMenu: React.FC = () => {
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
            {/* Category: Viennoiserie & Pastries */}
            <ScrollReveal className="bg-bakery-cream rounded-[2rem] p-5 shadow-soft hover:-translate-y-[6px] hover:scale-[1.02] hover:shadow-xl transition-all duration-[300ms] ease-out">
              <h3 className="font-serif text-4xl lg:text-5xl mb-4">Signature Cakes</h3>
              <p className="font-serif italic text-bakery-brown/80 mb-10 text-lg border-b border-bakery-brown/10 pb-8">
                Our take on classic celebrations, handcrafted over three days for exceptional flavour and texture.
              </p>
              
              <MenuItem 
                title="Classic Chocolate Truffle" 
                price="₹4500" 
                description="Made with premium dark Valrhona chocolate, this cake is dense, moist, and deeply satisfying." 
              />
              <MenuItem 
                title="Red Velvet Dream" 
                price="₹5500" 
                description="Our signature red velvet sponge wrapped in a smooth, rich cream cheese frosting." 
              />
              <MenuItem 
                title="Almond Praline Cake" 
                price="₹6500" 
                description="Filled with a generous layer of house-made almond frangipane, topped with toasted almonds and caramel." 
              />
              <MenuItem 
                title="Seasonal Berry Vanilla" 
                price="₹6000" 
                description="A rotating special featuring the best fruit from the local market, nestled in light vanilla bean buttercream." 
              />
              <MenuItem 
                title="Cardamom Caramel Crunch" 
                price="₹5500" 
                description="Soft, pillowy sponge layered with aromatic cardamom cream and crunchy salted caramel." 
              />
            </ScrollReveal>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-8">
            
            {/* Category: Hearth & Hand Breads */}
            <ScrollReveal className="bg-bakery-cream rounded-[2rem] p-5 shadow-soft hover:-translate-y-[6px] hover:scale-[1.02] hover:shadow-xl transition-all duration-[300ms] ease-out">
              <h3 className="font-serif text-4xl lg:text-5xl mb-4">Petite Treats & Tarts</h3>
              <p className="font-serif italic text-bakery-brown/80 mb-10 text-lg border-b border-bakery-brown/10 pb-8">
                Delicate, bite-sized perfections. Available after 9 AM until sold out.
              </p>
              
              <MenuItem 
                title="Classic Lemon Tart" 
                price="₹750" 
                description="Our signature tart. A beautiful crisp shell filled with zesty, bright lemon curd. Perfect for everything." 
              />
              <MenuItem 
                title="Matcha White Chocolate Cupcake" 
                price="₹450" 
                description="A hearty and wholesome cupcake packed with premium matcha powder and topped with a swirl of white chocolate ganache." 
              />
              <MenuItem 
                title="Basque Burnt Cheesecake Slice" 
                price="₹800" 
                description="A soft, creamy center with the signature caramelized top. Makes for the ultimate dessert experience." 
              />
            </ScrollReveal>
          </div>

          {/* Column 3 (was combined with Column 2 previously, keeping layout structure) */}
          <div className="flex flex-col gap-8">
            {/* Category: Coffee & Beverages */}
            <ScrollReveal className="bg-bakery-cream rounded-[2rem] p-5 shadow-soft hover:-translate-y-[6px] hover:scale-[1.02] hover:shadow-xl transition-all duration-[300ms] ease-out">
               <h3 className="font-serif text-4xl lg:text-5xl mb-4">Coffee & Beverages</h3>
               <p className="font-serif italic text-bakery-brown/80 text-lg">
                Brewed with care to start your day right.
               </p>
               {/* Placeholders for brevity */}
            </ScrollReveal>
          </div>

        </div>
      </Container>
    </section>
  );
};
