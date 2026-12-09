import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Plane, MapPin, Sparkles, ArrowRight, PhoneCall } from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { FloatingActionBar } from '@/components/sections/FloatingActionBar';
import { getCityBySlug, CITIES } from '@/lib/cities';
import NotFound from '@/pages/not-found';
import heroImage from '@assets/generated_images/hero-suv.webp';

export default function CityPage() {
  const [location] = useLocation();
  const city = getCityBySlug(location.split('/').filter(Boolean).at(-1) ?? '');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (city) {
      document.title = `Limo & Car Service in ${city.name}, TX | Arslan Edwan Limousine`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', `Request chauffeured airport transfers, black SUVs and group transportation in ${city.name}, Texas. Vehicle availability and prices require confirmation.`);
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://www.arslanedwan.com/limo-service/${city.slug}`);
    }
    return () => {
      document.title = "Arslan Edwan Limousine";
    };
  }, [city]);

  if (!city) return <NotFound />;

  const otherCities = CITIES.filter((c) => c.slug !== city.slug);

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] text-[#f0f0f0] pb-28 md:pb-0">
      <Navbar />

      <main className="flex-1">
        {/* City Hero */}
        <section className="relative pt-40 pb-20 md:pt-52 md:pb-28 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={heroImage}
              alt={`Luxury chauffeured car service in ${city.name}, Texas`}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/80 via-[#0d0d0d]/40 to-[#0d0d0d]"></div>
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[1200px]">
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-widest text-black bg-gradient-to-r from-[#C9A84C] to-[#E2C36A] rounded-full">
              Serving {city.name}, Texas
            </span>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.1] font-light mb-6 max-w-3xl">
              Limousine &amp; Black Car Service in <span className="text-gold">{city.name}</span>
            </h1>
            <p className="text-white/70 font-light max-w-2xl leading-relaxed mb-8">{city.intro}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={`${import.meta.env.BASE_URL}book`} className="btn-gold text-center">
                Request a Quote
              </a>
              <a
                href="tel:+17184967602"
                className="btn-outline inline-flex items-center justify-center gap-2 group"
              >
                <PhoneCall size={18} className="group-hover:text-gold transition-colors" />
                Call for a Quote
              </a>
            </div>
          </div>
        </section>

        {/* Info cards */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card-luxe border border-[#C9A84C]/20 rounded-3xl p-8">
                <div className="p-3 bg-white/5 rounded-full text-gold w-fit mb-5">
                  <Plane size={22} />
                </div>
                <h2 className="font-serif text-2xl mb-4">Airport Transfers</h2>
                <ul className="text-white/60 text-sm font-light space-y-3">
                  <li className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <span>DFW International</span>
                    <span className="text-gold/90 whitespace-nowrap">Ask for route estimate</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <span>Dallas Love Field</span>
                    <span className="text-gold/90 whitespace-nowrap">Ask for route estimate</span>
                  </li>
                  <li className="pt-1 leading-relaxed">
                    Flight monitoring, meet-and-greet and waiting arrangements may be requested. Ask dispatch to confirm what is included in your quote.
                  </li>
                </ul>
              </div>

              <div className="bg-card-luxe border border-[#C9A84C]/20 rounded-3xl p-8">
                <div className="p-3 bg-white/5 rounded-full text-gold w-fit mb-5">
                  <MapPin size={22} />
                </div>
                <h2 className="font-serif text-2xl mb-4">Around {city.name}</h2>
                <ul className="text-white/60 text-sm font-light space-y-3">
                  {city.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <MapPin size={14} className="text-gold mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card-luxe border border-[#C9A84C]/20 rounded-3xl p-8">
                <div className="p-3 bg-white/5 rounded-full text-gold w-fit mb-5">
                  <Sparkles size={22} />
                </div>
                <h2 className="font-serif text-2xl mb-4">Popular Trips</h2>
                <ul className="text-white/60 text-sm font-light space-y-3">
                  {city.occasions.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <ArrowRight size={14} className="text-gold mt-0.5 shrink-0" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-[#0a0a0a] border-y border-[#C9A84C]/10">
          <div className="container mx-auto px-4 md:px-6 max-w-[1200px] text-center">
            <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4 block">
              {city.county} &middot; Dallas&ndash;Fort Worth Metroplex
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light mb-6">
              Your Chauffeur in {city.name} Awaits
            </h2>
            <p className="text-white/60 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Request a written quote for luxury sedans, SUVs, Sprinters and group transportation. Rates, scheduling and vehicle availability depend on the itinerary and must be confirmed before booking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`${import.meta.env.BASE_URL}#fleet`} className="btn-outline text-center">
                View Our Fleet
              </a>
              <a href={`${import.meta.env.BASE_URL}book`} className="btn-gold text-center">
                Request a Quote
              </a>
            </div>
          </div>
        </section>

        {/* Other cities */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
            <h3 className="font-serif text-2xl mb-6 text-center">Also Serving</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/limo-service/${c.slug}`}
                  className="px-5 py-2 rounded-full border border-white/15 text-sm text-white/70 hover:text-gold hover:border-gold/50 transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FloatingActionBar />
      <Footer />
    </div>
  );
}
