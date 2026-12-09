import {useEffect, useState, type FormEvent} from 'react';
import {Navbar} from '@/components/sections/Navbar';
import {Footer} from '@/components/sections/Footer';
const EMAIL='edwanarslan@gmail.com';
export default function Book(){
 const [tripType,setTripType]=useState('One-way transfer');
 const [sending,setSending]=useState(false);
 const [status,setStatus]=useState<'idle'|'success'|'error'>('idle');
 const [errorMessage,setErrorMessage]=useState('');
 useEffect(()=>{document.title='Request a Limousine Quote | Arslan Edwan Limousine';document.querySelector('link[rel="canonical"]')?.setAttribute('href','https://www.arslanedwan.com/book');document.querySelector('meta[name="description"]')?.setAttribute('content','Request a quote for Dallas–Fort Worth airport transfers, black SUV service, luxury sedans, Sprinters, and hourly chauffeured transportation.');},[]);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(sending)return;
  const form=e.currentTarget;
  const data=Object.fromEntries(new FormData(form).entries());
  if(data.website){setStatus('success');return;}
  setSending(true);
  setStatus('idle');
  setErrorMessage('');
  try{
   const payload={...data,tripType,_subject:'New Arslan Edwan Limousine quote request — '+String(data.full_name||'Website visitor'),_template:'table',_captcha:'true',_url:'https://www.arslanedwan.com/book'};
   const response=await fetch('https://formsubmit.co/ajax/'+EMAIL,{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify(payload),
   });
   const result:unknown=await response.json();
   const outcome=result && typeof result==='object'?result as Record<string,unknown>:{};
   if(!response.ok || (outcome.success!==true && outcome.success!=='true')){
    const message=typeof outcome.message==='string'?outcome.message:'The email service could not accept your request.';
    throw new Error(message);
   }
   setStatus('success');
   form.reset();
   setTripType('One-way transfer');
  }catch(err){
   setErrorMessage(err instanceof Error?err.message:'Please try again.');
   setStatus('error');
  }finally{setSending(false);}
 }
 const field='mt-2 w-full rounded border border-[#C9A84C]/30 bg-[#191919] p-3 text-white';
 return <div className="min-h-screen bg-[#0d0d0d] text-white"><Navbar/><main className="max-w-3xl mx-auto px-5 pt-36 pb-28"><p className="text-gold tracking-widest uppercase">Dallas–Fort Worth private transportation</p><h1 className="font-serif text-5xl my-6">Request Your Quote</h1><p className="text-white/70 mb-5">Complete your itinerary and press Submit Quote Request. Your inquiry will be sent to our reservations inbox. We will contact you to confirm pricing and availability. This form does not collect payment or confirm a reservation.</p><p className="mb-8"><a href="tel:+17184967602" className="text-gold underline">Prefer to call? (718) 496-7602</a></p><form onSubmit={submit} className="grid gap-5"><div className="absolute -left-[10000px]" aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off"/></label></div><label>Full name *<input className={field} name="full_name" required autoComplete="name"/></label><div className="grid md:grid-cols-2 gap-5"><label>Email *<input className={field} type="email" name="email" required autoComplete="email"/></label><label>Phone *<input className={field} type="tel" name="phone" required autoComplete="tel"/></label></div><label>Service type<select className={field} value={tripType} onChange={e=>setTripType(e.target.value)}><option>One-way transfer</option><option>Round trip</option><option>Hourly charter</option><option>Airport arrival pickup</option><option>Airport departure</option><option>Wedding or event</option><option>Corporate / group transfer</option><option>Private aviation / FBO</option><option>VIP / exotic vehicle request</option><option>Concert / sporting event</option><option>Custom itinerary / other</option></select></label><div className="grid md:grid-cols-2 gap-5"><label>Pickup date and time *<input className={field} name="pickup_date_time" type="datetime-local" required/></label><label>Vehicle preference<select name="vehicle" className={field} defaultValue={new URLSearchParams(window.location.search).get("vehicle") ?? "Best available"}><option>Best available</option><option>Cadillac Escalade</option><option>Executive Black SUV</option><option>Luxury Sedan</option><option>Mercedes-Benz Sprinter</option><option>55 Passenger Bus</option><option>Mercedes-Benz Maybach</option><option>BMW 7 Series 2026</option><option>Rolls-Royce</option><option>Lamborghini</option><option>McLaren</option><option>Hummer H2</option><option>Stretch Limousine</option></select></label></div><label>Pickup location *<input className={field} name="pickup_location" required placeholder="Airport, hotel, or street address"/></label><label>Drop-off location *<input className={field} name="dropoff_or_stops" required placeholder="Destination address or airport terminal"/></label><label>Additional stops<textarea className={field} name="additional_stops" rows={2} placeholder="List each additional stop and address, if any"/></label><div className="grid md:grid-cols-2 gap-5"><label>Number of passengers *<input className={field} name="passengers" type="number" min="1" max="99" required/></label><label>Bags / luggage<input className={field} name="luggage" type="number" min="0" max="99"/></label></div><div className="grid md:grid-cols-2 gap-5"><label>Airline<input className={field} name="airline" placeholder="e.g. American Airlines"/></label><label>Flight number<input className={field} name="flight_number" placeholder="e.g. AA1234"/></label></div><label>Hourly service duration (hours)<input className={field} name="hourly_duration_hours" type="number" min="1" max="24" step="0.5" placeholder="For hourly chauffeur requests"/></label><label>FBO, event or other arrival details<input className={field} name="flight_or_event" placeholder="Private terminal name, event venue or flight notes"/></label><div className="grid md:grid-cols-2 gap-5"><label>Child seats required<select className={field} name="child_seats"><option value="None">None</option><option>1 child seat</option><option>2 child seats</option><option>3 or more — confirm availability</option></select></label><label>Wheelchair accessibility request<select className={field} name="wheelchair_accessibility"><option value="No request">No request</option><option>Wheelchair-accessible vehicle requested</option><option>Assistance needs — describe below</option></select></label></div><label>Special requests, accessibility needs or anything else<textarea className={field} name="special_requests" rows={4} placeholder="Car seats, wheelchair-accessible vehicle, meet-and-greet, extra stops, special requests…"/></label><button className="btn-gold p-4" type="submit" disabled={sending}>{sending?'Sending request…':'Submit Quote Request'}</button>{status==='success' && <p role="status" className="border border-green-600/60 p-4 text-green-300">Thank you! Your quote request was accepted for delivery to our reservations inbox. This is not a booking confirmation.</p>}{status==='error' && <p role="alert" className="border border-red-500/60 p-4 text-red-300">We could not submit your request. {errorMessage} Please contact us directly by email or phone.</p>}</form><p className="text-white/50 text-sm mt-6">Submitting sends your information through our third-party form email service. Vehicle choice and availability are subject to confirmation. Do not include credit card information. If the form fails, email <a className="text-gold" href="mailto:edwanarslan@gmail.com">edwanarslan@gmail.com</a> or call us.</p></main><Footer/></div>
}
