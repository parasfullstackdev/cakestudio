import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/shared/Navbar';
import { Footer } from './components/shared/Footer';
import { Hero } from './components/sections/Hero';
import { WarmDailyMenu } from './components/sections/WarmDailyMenu';
import { Legacy } from './components/sections/Legacy';
import { Testimonials } from './components/sections/Testimonials';
import { JoinTheNeighborhood } from './components/sections/JoinTheNeighborhood';
import { DetailedMenu } from './components/sections/DetailedMenu';

function HomePage() {
  return (
    <>
      <Hero />
      <WarmDailyMenu />
      <Legacy />
      <Testimonials />
      <JoinTheNeighborhood />
    </>
  );
}

function MenuPage() {
  return (
    <div className="bg-bakery-pink min-h-screen">
      <DetailedMenu />
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
