import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Fleet } from '@/components/sections/Fleet';
import { FleetShowcase } from '@/components/sections/FleetShowcase';
import { Services } from '@/components/sections/Services';
import { TrustBadges } from '@/components/sections/TrustBadges';
import { ServiceArea } from '@/components/sections/ServiceArea';
import { FAQ } from '@/components/sections/FAQ';
import { RatesCompliance } from '@/components/sections/RatesCompliance';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { FloatingActionBar } from '@/components/sections/FloatingActionBar';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] text-[#f0f0f0] pb-28 md:pb-0">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        <FleetShowcase />
        <Fleet />
        <Services />
        <TrustBadges />

        <ServiceArea />
        <FAQ />
        <RatesCompliance />
        <Contact />
      </main>
      
      <FloatingActionBar />
      <Footer />
    </div>
  );
}