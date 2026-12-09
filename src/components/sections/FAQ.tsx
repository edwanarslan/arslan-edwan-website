import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
export const faqs=[
 ['Do you provide DFW Airport black SUV transportation?','You can request a chauffeured Cadillac Escalade pickup or drop-off at DFW International Airport. Include your airline, flight number, terminal when known, and luggage details for a tailored quote.'],
 ['Do you serve Dallas Love Field (DAL)?','We welcome inquiries for Love Field airport transfers. Share your flight number and preferred pickup instructions when requesting a quote.'],
 ['Can I request a Cadillac Escalade for my trip?','The Escalade is the featured premium black SUV. Vehicle availability and the exact configuration must be confirmed with your reservation.'],
 ['Can I book from Frisco, Plano, Allen, McKinney or Prosper?','Request pickups in these and other Dallas–Fort Worth communities. Availability, distance and pricing are confirmed for each trip.'],
 ['Can I reserve hourly chauffeur service?','Yes, ask for an hourly charter quote for business meetings, dining, special events or a multi-stop itinerary. Include total hours and stops.'],
 ['How do I book a round trip?','Provide both dates, pickup times, addresses and flight numbers if applicable. You will receive availability and pricing details before confirmation.'],
 ['How much does an airport transfer cost?','Rates depend on route, vehicle, date, time, wait requirements and stops. Request a personalized quote; no fixed fare is guaranteed on this website.'],
 ['Is gratuity included in the quote?','Please ask whether gratuity, tolls, airport fees, parking and waiting time are included before booking.'],
 ['What is the cancellation policy?','Cancellation and refund terms should be provided with your confirmed quote. Ask for the written policy before paying.'],
 ['Do you monitor flight delays?','Please include your flight number and ask dispatch to confirm whether flight monitoring is included with your reservation.'],
 ['Where will I meet my chauffeur at DFW?','Pickup instructions vary by terminal and reservation. Request precise meeting details when your ride is confirmed.'],
 ['Can you accommodate several suitcases?','Provide your passenger count and the number and size of bags. Actual cargo capacity depends on the vehicle configuration.'],
 ['Are child car seats available?','Mention the number and age or size of children when requesting a quote. Car-seat availability and any additional fee must be confirmed in advance.'],
 ['Can I request transportation to AT&T Stadium or Dickies Arena?','Yes, submit your event, pickup location, destination and desired return time for a quote. Event traffic and pickup zones can affect arrangements.'],
 ['Do you serve private aviation terminals?','You may request transportation to or from an FBO or private aviation terminal. Include the terminal name, address and aircraft details if appropriate.'],
 ['How far in advance should I request a reservation?','Earlier requests are recommended for peak travel periods, holidays and major events. Last-minute availability is not guaranteed.'],
 ['Do you provide wedding transportation?','Request a black SUV itinerary for wedding parties, guests or the couple. Include addresses, schedule and all passenger counts.'],
 ['Can I request a Mercedes-Benz Sprinter or a 55 passenger bus?','Yes. Group transportation options such as a Sprinter van or 55 passenger motor coach may be requested for events, airport groups and corporate transportation. Availability and pricing must be confirmed in writing.'],
 ['Do you offer luxury sedans like a Mercedes-Benz Maybach or BMW 7 Series?','You may request premium sedan options including a Mercedes-Benz Maybach or a black-on-black BMW 7 Series 2026. Exact vehicle availability and configuration are confirmed before booking.'],
 ['Can I request a Rolls-Royce, Lamborghini, McLaren or Hummer H2?','Yes, you may request these black specialty vehicles for eligible itineraries. Exact model, driver arrangements, capacity, permitted use and availability must be confirmed in writing before booking.'],
 ['How will I know my booking is confirmed?','Your trip is confirmed only after receiving an explicit reservation confirmation; submitting the inquiry alone does not reserve a vehicle.'],
];
export function FAQ(){const [open,setOpen]=useState<number|null>(0);return <section id="faq" className="py-20 bg-[#121212]"><div className="max-w-3xl mx-auto px-5"><h2 className="font-serif text-4xl mb-4">Dallas–Fort Worth Black Car FAQs</h2><p className="text-white/60 mb-10">Answers to common planning questions. Confirm all service terms when booking.</p><div className="space-y-3">{faqs.map(([q,a],i)=><div key={q} className="border border-white/15 rounded-xl"><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)} className="flex justify-between items-center p-5 w-full text-left"><span>{q}</span><ChevronDown className="text-gold shrink-0"/></button>{open===i&&<p className="px-5 pb-5 text-white/70">{a}</p>}</div>)}</div></div></section>}
