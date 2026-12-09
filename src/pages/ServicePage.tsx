import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { getServiceBySlug, SERVICE_PAGES } from '@/lib/services';
import NotFound from '@/pages/not-found';
import hero from '@assets/generated_images/hero-suv.webp';

export default function ServicePage() {
  const [location] = useLocation();
  const service = getServiceBySlug(location.split('/').filter(Boolean).at(-1) ?? '');
  useEffect(() => {
    if (!service) return;
    document.title = service.title + ' | Arslan Edwan Limousine';
    document.querySelector('meta[name="description"]')?.setAttribute('content', service.seoDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://www.arslanedwan.com/services/' + service.slug);
  }, [service]);
  if (!service) return <NotFound />;
  return <div className="min-h-screen bg-[#0d0d0d] text-white">
    <Navbar/>
    <main>
      <section className="relative pt-40 pb-24 border-b border-[#C9A84C]/20">
        <img src={hero} alt="Illustrative luxury black SUV for chauffeur service" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="uppercase text-gold tracking-[.2em] text-xs mb-5">Dallas–Fort Worth · Transportation inquiries</p>
          <h1 className="font-serif text-4xl md:text-6xl max-w-3xl mb-6">{service.title}</h1>
          <p className="max-w-3xl text-lg text-white/80 leading-8">{service.intro}</p>
          <Link href="/book" className="btn-gold inline-block mt-8">Request a Written Quote</Link>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        <div><h2 className="font-serif text-3xl mb-7">Details to Share</h2>
          <ul className="list-disc pl-6 space-y-5 text-white/75">{service.bulletPoints.map(item=><li key={item}>{item}</li>)}</ul>
        </div>
        <div><h2 className="font-serif text-3xl mb-7">Before Your Trip</h2>
          <ul className="list-disc pl-6 space-y-5 text-white/75">{service.tips.map(item=><li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="font-serif text-3xl mb-4">Other Transportation Services</h2>
        <div className="flex gap-3 flex-wrap">{SERVICE_PAGES.filter(s=>s.slug!==service.slug).map(s=><Link key={s.slug} href={'/services/'+s.slug} className="border border-[#C9A84C]/30 rounded-full text-sm px-4 py-2 hover:text-gold">{s.title}</Link>)}</div>
        <p className="text-white/60 mt-10 text-sm">This page describes services available for inquiry, not confirmed reservations. Exact vehicles, pricing, accessibility options and availability will be confirmed in writing. Images are illustrative.</p>
      </section>
    </main><Footer/>
  </div>;
}
