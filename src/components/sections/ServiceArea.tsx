import { MapPin } from 'lucide-react';
import { Link } from 'wouter';
import { CITIES } from '@/lib/cities';

export function ServiceArea() {
  const airports = ['DFW International Airport', 'Dallas Love Field (DAL)', 'Addison Airport', 'Fort Worth Meacham'];
  const cities = ['Dallas', 'Fort Worth', 'Plano', 'Frisco', 'Arlington', 'Irving', 'McKinney', 'Southlake'];

  return (
    <section id="service-area" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <div className="w-full md:w-1/2">
            <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Service Area</span>
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-8">Serving the Entire DFW Metroplex</h2>
            <p className="text-white/70 font-light leading-relaxed mb-10">
              Whether you need an airport transfer across town or an hourly charter through the heart of Dallas, Arslan Edwan Limousine provides seamless, luxury transportation throughout North Texas.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-white font-serif text-xl mb-4 border-b border-gold/30 pb-2 inline-block">Airports</h3>
                <ul className="space-y-3">
                  {airports.map(airport => (
                    <li key={airport} className="flex items-start gap-2 text-white/70 text-sm">
                      <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                      <span>{airport}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-white font-serif text-xl mb-4 border-b border-gold/30 pb-2 inline-block">Major Cities</h3>
                <ul className="space-y-3">
                  {cities.map(city => (
                    <li key={city} className="flex items-start gap-2 text-white/70 text-sm">
                      <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                      <span>{city}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-white font-serif text-xl mb-4 border-b border-gold/30 pb-2 inline-block">Communities We Proudly Serve</h3>
              <div className="flex flex-wrap gap-2.5 mt-2">
                {CITIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/limo-service/${c.slug}`}
                    className="px-4 py-1.5 rounded-full border border-white/15 text-sm text-white/70 hover:text-gold hover:border-gold/50 transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-[#1a1a1a] p-8 md:p-12 rounded-2xl border border-white/5 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gold/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative z-10">
                <h3 className="font-serif text-2xl mb-4">Traveling beyond DFW?</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
                  We frequently accommodate long-distance charters to Austin, Houston, San Antonio, and beyond. Contact us to discuss your custom itinerary.
                </p>
                <a href="/book" className="btn-outline inline-block">
                  Discuss a Custom Trip
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}