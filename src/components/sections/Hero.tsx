import heroImage from '@assets/generated_images/fleet-escalade.webp';

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 pb-44 md:pb-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury SUV and chauffeur at night"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-60"
        />
        {/* Gradients for depth and legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/80 via-transparent to-[#0d0d0d]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[1200px]">
        <div className="max-w-3xl animate-in slide-in-from-bottom-8 fade-in duration-1000 fill-mode-both">
          <span className="inline-block px-3 py-1 mt-6 mb-6 text-xs font-bold uppercase tracking-widest text-black bg-gradient-to-r from-[#C9A84C] to-[#E2C36A] rounded-full">
            Uncompromised Elegance
          </span>
          
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-light mb-6">
            Ride in Luxury — <br />
            <span className="text-white/80">Dallas–Fort Worth Black SUV Service</span>
          </h1>
          
          <p className="hidden md:block text-lg md:text-xl text-white/70 font-light max-w-2xl leading-relaxed">
            Request private chauffeured transportation with luxury SUVs, executive sedans, Sprinter vans and larger group transportation for DFW and Love Field airport transfers, business travel and special events.
          </p>
        </div>
      </div>
    </section>
  );
}