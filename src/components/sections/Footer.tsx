import logo from '@/assets/arslan-logo.svg';
import { Link, useLocation } from 'wouter';
import { CITIES } from '@/lib/cities';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [location] = useLocation();
  // On subpages (e.g. city pages), anchor links must first navigate home
  const p = location === '/' ? '' : import.meta.env.BASE_URL;
  
  return (
    <footer className="bg-[#050505] border-t border-[#C9A84C]/20 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div>
            <a href={import.meta.env.BASE_URL} className="inline-block mb-6">
              <img
                src={logo}
                alt="Arslan Edwan Limousine Service"
                width={434}
                height={300}
                loading="lazy"
                decoding="async"
                className="h-28 w-auto"
              />
            </a>
            <p className="text-white/60 text-sm font-light leading-relaxed max-w-sm">
              Private transportation quote requests across the Dallas–Fort Worth area, with vehicles and availability confirmed in writing.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-serif text-xl mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-white/60 font-light">
              <li>
                <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Phone</span>
                <a href="tel:+17184967602" className="hover:text-gold transition-colors text-white">(718) 496-7602</a>
              </li>
              <li>
                <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Email</span>
                <a href="mailto:info@arslanedwan.com" className="hover:text-gold transition-colors">info@arslanedwan.com</a>
              </li>
              <li>
                <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Area Served</span>
                <span>DFW Metroplex, Texas</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-serif text-xl mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/60 font-light">
              <li><a href={`${p}#fleet`} className="hover:text-gold transition-colors">Our Fleet</a></li>
              <li><a href={`${p}#services`} className="hover:text-gold transition-colors">Services</a></li>
              <li><a href={`${p}#service-area`} className="hover:text-gold transition-colors">Service Area</a></li>
              <li><a href={`${p}#faq`} className="hover:text-gold transition-colors">FAQ</a></li>
              <li><a href={`${p}#rates-policies`} className="hover:text-gold transition-colors">Rates &amp; Policies</a></li>
              <li><Link href="/blog" className="hover:text-gold transition-colors">Blog</Link></li>
              <li><a href={`${import.meta.env.BASE_URL}book`} className="hover:text-gold transition-colors">Request a Quote</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-serif text-xl mb-6">Cities We Serve</h3>
            <ul className="space-y-3 text-sm text-white/60 font-light">
              {CITIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/limo-service/${c.slug}`} className="hover:text-gold transition-colors">
                    Limo Service {c.name}, TX
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
        
        <div className="py-7 border-t border-[#C9A84C]/20 text-center text-sm text-white/70 leading-7" aria-label="Accessibility and City of Dallas complaint information">
          <p>Wheelchair accessible vehicles available upon request.</p>
          <p>To report a complaint to the City of Dallas, dial <a href="tel:311" className="text-[#C9A84C] hover:underline">3-1-1</a>.</p>
          <p><a href={`${p}#rates-policies`} className="text-[#C9A84C] underline underline-offset-4 hover:text-white">Rates &amp; Policies</a></p>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 font-light">
          <p>&copy; {currentYear} Arslan Edwan Limousine. All rights reserved.</p>
          <p className="text-center md:text-right max-w-md">Trip details and availability are subject to written confirmation.</p>
        </div>
</div>
    </footer>
  );
}