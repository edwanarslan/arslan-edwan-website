import showcase from '@assets/generated_images/arslan-edwan-fleet-showcase.webp';

/** Customer-provided showcase graphic; decorative visual preview only. Navigation inside the graphic is not interactive. */
export function FleetShowcase() {
  return (
    <section id="fleet-showcase" aria-labelledby="fleet-showcase-title" className="bg-[#070707] border-y border-[#c9a84c]/30 py-14 md:py-20">
      <div className="max-w-[1536px] mx-auto px-4 md:px-6">
        <div className="text-center mb-8">
          <span className="text-[#c9a84c] uppercase tracking-[.24em] text-xs">Luxury Fleet Collection</span>
          <h2 id="fleet-showcase-title" className="font-serif text-3xl md:text-5xl mt-3">Discover Our Black Luxury Fleet</h2>
          <p className="text-white/60 mt-4">Explore VIP sedans, executive SUVs, exotic cars, Sprinter vans and larger group transportation.</p>
        </div>
        <img src={showcase} alt="Arslan Edwan Limousine black-and-gold luxury fleet showcase with vehicle models including Rolls-Royce, Maybach, BMW, Lamborghini, McLaren, Escalade, Sprinter, Hummer H2 and bus" loading="lazy" decoding="async" className="w-full h-auto rounded-lg border border-[#c9a84c]/25" />
        <p className="text-white/45 text-xs mt-4 text-center">Illustrative fleet showcase. Vehicle models, passenger counts, availability and service terms must be confirmed before booking.</p>
        <div className="flex gap-4 mt-7 justify-center flex-wrap">
          <a className="btn-outline px-6 py-3" href="#fleet">Explore Individual Vehicles</a>
          <a className="btn-gold px-6 py-3" href="/book">Request a Quote</a>
        </div>
      </div>
    </section>
  );
}
