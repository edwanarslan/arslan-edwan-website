import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Arslan Edwan Limousine provided the absolute perfect transportation for our wedding day. The Escalade was immaculate, and our chauffeur was a true gentleman. We didn't have to worry about a single detail.",
    author: "Sarah & James T.",
    role: "Wedding Clients"
  },
  {
    quote: "I rely on Arslan Edwan for all my Dallas executive travel. Flight tracking means they are always at DFW right when I land, even with delays. The S-Class is pristine and quiet enough to work during the ride.",
    author: "Michael R.",
    role: "Corporate Executive"
  },
  {
    quote: "Booked the Sprinter van for my daughter's prom group. As a parent, I wanted safety above all else. The chauffeur texted me when they arrived and when they dropped off. Absolute first-class service.",
    author: "Elena M.",
    role: "Parent"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-card-luxe border-y border-[#C9A84C]/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]"></div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px] relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light">Words from our Clients</h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#0d0d0d]/80 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-white/5 relative">
              <div className="flex gap-1 text-gold mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-white/80 font-serif italic text-lg leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </p>
              <div>
                <p className="font-medium text-white tracking-wide">{t.author}</p>
                <p className="text-gold text-sm uppercase tracking-widest mt-1">{t.role}</p>
              </div>
              
              {/* Decorative quote mark */}
              <div className="absolute top-8 right-8 text-7xl font-serif text-white/5 leading-none select-none pointer-events-none">
                "
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}