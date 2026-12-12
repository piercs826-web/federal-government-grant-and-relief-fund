import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import HowItWorks from '@/components/HowItWorks';
import Providers from '@/components/Providers';
import StaySafe from '@/components/StaySafe';
import Eligibility from '@/components/Eligibility';
import Faq from '@/components/Faq';
import Help from '@/components/Help';
import Footer from '@/components/Footer';
import GrantCheck from '@/components/GrantCheck';
import AdSlot from '@/components/AdSlot';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <Header />
      <main>
        <Hero />
        <GrantCheck />
        <About />
        <HowItWorks />
        <Providers />
        <StaySafe />
        <Eligibility />
        <AdSlot />
        <Faq />
        <Help />
      </main>
      <Footer />
    </div>
  );
}
