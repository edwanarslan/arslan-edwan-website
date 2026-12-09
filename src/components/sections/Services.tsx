import { Link } from 'wouter';
import { Plane, Briefcase, Heart, Music, GlassWater, Clock } from 'lucide-react';

const services = [
  {
    title: 'Airport Transfers',
    slug: 'dfw-airport',
    icon: <Plane size={32} className="text-gold mb-6" />,
    description: 'Reliable transfers to and from DFW International, Dallas Love Field, and private FBOs. Ask about flight monitoring and meet-and-greet arrangements with your quote.'
  },
  {
    title: 'Corporate / Black Car',
    slug: 'corporate',
    icon: <Briefcase size={32} className="text-gold mb-6" />,
    description: 'Impress clients and arrive prepared. A quiet, professional environment tailored for the modern executive on the move.'
  },
  {
    title: 'Weddings',
    slug: 'wedding',
    icon: <Heart size={32} className="text-gold mb-6" />,
    description: 'Black SUV transportation requests for wedding parties and special occasions.'
  },
  {
    title: 'Proms & Formals',
    slug: 'vip',
    icon: <Music size={32} className="text-gold mb-6" />,
    description: 'Safe, stylish, and memorable rides for students. Ask about availability, vehicle configuration and trip arrangements in advance.'
  },
  {
    title: 'Night Out',
    slug: 'concerts',
    icon: <GlassWater size={32} className="text-gold mb-6" />,
    description: 'Elevate your evening at the theater, sporting events, or fine dining. Door-to-door service without the hassle of parking or navigation.'
  },
  {
    title: 'Hourly Charters',
    slug: 'hourly',
    icon: <Clock size={32} className="text-gold mb-6" />,
    description: 'Ultimate flexibility. Ask about hourly charters, minimum booking time and multi-stop availability.'
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-[#121212] border-y border-[#C9A84C]/10 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.03),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px] relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light">Bespoke Services</h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => (
            <div 
              key={service.title} 
              className="bg-[#0d0d0d] border border-white/5 p-8 md:p-10 rounded-2xl hover:border-gold/30 transition-colors duration-300 group"
            >
              <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                {service.icon}
                <h3 className="font-serif text-2xl mb-4">{service.title}</h3>
                <p className="text-white/60 font-light leading-relaxed text-sm">
                  {service.description}
                </p>
                <Link href={'/services/' + service.slug} className="inline-block text-gold underline underline-offset-4 text-sm mt-5">Explore service details</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-10 text-sm">
          <Link href="/services/love-field" className="text-gold hover:underline">Dallas Love Field Transfers</Link>
          <Link href="/services/black-car" className="text-gold hover:underline">Executive Black Car</Link>
          <Link href="/services/private-aviation" className="text-gold hover:underline">Private FBO Transfers</Link>
          <Link href="/services/group-transport" className="text-gold hover:underline">Group Transportation</Link>
          <Link href="/services/sprinter-motorcoach" className="text-gold hover:underline">Sprinter &amp; Motorcoach</Link>
        </div>
      </div>
    </section>
  );
}