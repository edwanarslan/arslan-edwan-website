import escaladeImg from '@assets/generated_images/fleet-escalade.webp';
import sprinterImg from '@assets/generated_images/sprinter-black.png';
import coachBusImg from '@assets/generated_images/coach-bus-55-passenger.png';
import maybachImg from '@assets/generated_images/mercedes-maybach-black.png';
import bmw7Img from '@assets/generated_images/bmw-7-series-2026-black.png';
import rolls_royce_blackImg from '@assets/generated_images/rolls-royce-black.webp';
import lamborghini_blackImg from '@assets/generated_images/lamborghini-black.webp';
import mclaren_blackImg from '@assets/generated_images/mclaren-black.webp';
import hummer_h2_blackImg from '@assets/generated_images/hummer-h2-black.webp';
import { Users, Briefcase } from 'lucide-react';

const vehicles = [
  {
    name: 'Cadillac Escalade',
    type: 'Luxury Black SUV',
    passengers: 'Up to 6',
    luggage: 'Confirm',
    image: escaladeImg,
    alt: 'Black Cadillac Escalade luxury SUV',
    description:
      'Our signature upscale SUV choice for airport transfers, executives and special events. Exact passenger and luggage capacity varies by configuration.',
  },
  {
    name: 'Executive Black SUV',
    type: 'SUV on request',
    passengers: 'Varies',
    luggage: 'Confirm',
    image: escaladeImg,
    alt: 'Executive black SUV chauffeur vehicle',
    description:
      'Additional executive SUV options may be sourced for larger parties or special itineraries; make, model and availability are confirmed before booking.',
  },
  {
    name: 'Luxury Sedan',
    type: 'Executive sedan on request',
    passengers: 'Up to 3',
    luggage: 'Confirm',
    image: bmw7Img,
    alt: 'Luxury executive sedan in black',
    description:
      'Sedan service for solo travelers and small groups, subject to advance vehicle confirmation. Ask for the sedan option that best fits your itinerary and luggage needs.',
  },
  {
    name: 'Mercedes-Benz Sprinter',
    type: 'Group transportation',
    passengers: 'Up to 14',
    luggage: 'Confirm',
    image: sprinterImg,
    alt: 'Black Mercedes-Benz Sprinter van',
    description:
      'A premium group option for corporate teams, airport arrivals and event transportation. Seating layout and luggage capacity are confirmed with your quote.',
  },
  {
    name: '55 Passenger Bus',
    type: 'Motor coach on request',
    passengers: 'Up to 55',
    luggage: 'Confirm',
    image: coachBusImg,
    alt: 'Black 55 passenger motor coach bus',
    description:
      'Ideal for conferences, weddings, sports events and larger group movements. Motor coach availability, itinerary rules and baggage capacity are confirmed in writing.',
  },
  {
    name: 'Mercedes-Benz Maybach',
    type: 'Ultra-luxury sedan',
    passengers: 'Up to 3',
    luggage: 'Confirm',
    image: maybachImg,
    alt: 'Black Mercedes-Benz Maybach sedan',
    description:
      'An executive flagship sedan for VIP transportation, luxury evenings and premium airport service. Model, trim and availability are confirmed before reservation.',
  },
  {
    name: 'BMW 7 Series 2026',
    type: 'Black on black executive sedan',
    passengers: 'Up to 3',
    luggage: 'Confirm',
    image: bmw7Img,
    alt: '2026 BMW 7 Series black on black luxury sedan',
    description:
      'Request a black-on-black 2026 BMW 7 Series for a refined executive experience. Exact vehicle specification and availability are confirmed with your quote.',
  },
  {name: 'Rolls-Royce', type: 'Ultra-Luxury Sedan — on request', passengers: 'Up to 3', luggage: 'Confirm', image: rolls_royce_blackImg, alt: 'Illustrative black Rolls-Royce luxury vehicle', description: 'A statement of timeless luxury for VIP arrivals, private occasions, and exceptional chauffeur experiences.'},
  {name: 'Lamborghini', type: 'Exotic Sports Car — on request', passengers: 'Model dependent', luggage: 'Confirm', image: lamborghini_blackImg, alt: 'Illustrative black Lamborghini luxury vehicle', description: 'A dramatic all-black exotic for special occasions and premium arrival experiences. Confirm model, seating and luggage.'},
  {name: 'McLaren', type: 'Exotic Sports Car — on request', passengers: 'Model dependent', luggage: 'Confirm', image: mclaren_blackImg, alt: 'Illustrative black McLaren luxury vehicle', description: 'An all-black supercar option for special celebrations and exclusive outings, subject to vehicle and chauffeur availability.'},
  {name: 'Hummer H2', type: 'Luxury Specialty SUV — on request', passengers: 'Configuration dependent', luggage: 'Confirm', image: hummer_h2_blackImg, alt: 'Illustrative black Hummer H2 luxury vehicle', description: 'A bold black Hummer H2 option for events, groups and statement arrivals; exact passenger capacity varies by configuration.'},
  {
    name: 'Stretch Limousine',
    type: 'Special event service on request',
    passengers: 'Varies',
    luggage: 'Confirm',
    image: escaladeImg,
    alt: 'Illustrative black SUV placeholder for stretch limousine inquiry',
    description:
      'Ask about stretch limousine availability for weddings, proms and special occasions; vehicle details are provided with your written quote.',
  },
];

export function Fleet() {
  return (
    <section id="fleet" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Our Collection</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light">The Executive Fleet</h2>
          <p className="text-white/60 max-w-3xl mx-auto mt-6">
            Explore luxury SUVs, executive sedans, group transportation and premium specialty vehicles. Final vehicle availability,
            passenger capacity and luggage space are confirmed with your written quote. Images are illustrative and do not verify our ownership of any particular vehicle.
          </p>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-8"></div>
        </div>

        <div className="flex flex-col gap-12 md:gap-20">
          {vehicles.map((vehicle, index) => (
            <div
              key={vehicle.name}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center group`}
            >
              <div className="w-full md:w-3/5 overflow-hidden rounded-2xl border border-white/5 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                <img
                  src={vehicle.image}
                  alt={vehicle.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] md:aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="w-full md:w-2/5 flex flex-col items-start">
                <span className="text-white/50 tracking-widest uppercase text-xs mb-2">{vehicle.type}</span>
                <h3 className="font-serif text-3xl md:text-4xl mb-4">{vehicle.name}</h3>
                <p className="text-white/70 font-light leading-relaxed mb-8">{vehicle.description}</p>

                <div className="flex items-center gap-6 mb-8 text-sm text-white/80 border-y border-white/10 py-4 w-full">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-gold" />
                    <span>{vehicle.passengers} passengers</span>
                  </div>
                  <div className="w-[1px] h-4 bg-white/20"></div>
                  <div className="flex items-center gap-2">
                    <Briefcase size={16} className="text-gold" />
                    <span>Bags: {vehicle.luggage}</span>
                  </div>
                </div>

                <a href={`${import.meta.env.BASE_URL}book?vehicle=${encodeURIComponent(vehicle.name)}`} className="btn-outline text-sm py-2 px-6">
                  Request a Quote
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
