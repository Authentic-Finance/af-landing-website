import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import BusinessPlans from './components/BusinessPlans';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col justify-between overflow-x-hidden">
      <div>
        <Navbar />
        <Hero />
        <Features />
        <BusinessPlans />
        <WhyChooseUs />
      </div>
      <Footer />
    </div>
  );
}