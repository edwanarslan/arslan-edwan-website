import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Menu, X, PhoneCall } from 'lucide-react';
import logo from '@/assets/arslan-logo.svg';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  // On subpages (e.g. city pages), anchor links must first navigate home
  const anchorPrefix = location === '/' ? '' : import.meta.env.BASE_URL;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Fleet', href: `${anchorPrefix}#fleet` },
    { name: 'Services', href: `${anchorPrefix}#services` },
    { name: 'Service Area', href: `${anchorPrefix}#service-area` },
    { name: 'FAQ', href: `${anchorPrefix}#faq` },
    { name: 'Contact', href: `${anchorPrefix}#contact` },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0d0d0d]/80 backdrop-blur-[16px] border-b border-[#C9A84C]/30 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between max-w-[1200px]">
        {/* Logo */}
        <a href={import.meta.env.BASE_URL} className="flex items-center z-50">
          <img
            src={logo}
            alt="Arslan Edwan Limousine Service"
            width={434}
            height={300}
            className={`w-auto transition-all duration-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] ${
              isScrolled ? 'h-10 md:h-12' : 'h-12 md:h-16'
            }`}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href={`${import.meta.env.BASE_URL}book`} className="btn-gold inline-block text-sm px-6 py-2">
            Request a Quote
          </a>
          <a
            href="tel:+17184967602"
            className="btn-outline inline-flex items-center gap-2 text-sm px-6 py-2 whitespace-nowrap group"
          >
            <PhoneCall size={16} className="group-hover:text-gold transition-colors" />
            Call for a Quote
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav Overlay */}
        <div
          className={`fixed inset-0 bg-[#0d0d0d] z-40 flex flex-col items-center justify-center transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl font-serif text-white hover:text-gold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href={`${import.meta.env.BASE_URL}book`}
              className="btn-gold mt-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              Request a Quote
            </a>
            <div className="mt-8 flex flex-col items-center gap-2">
              <span className="text-sm text-white/60">Questions? Call us</span>
              <a href="tel:+17184967602" className="text-xl text-gold font-serif">
                Contact for a quote
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}