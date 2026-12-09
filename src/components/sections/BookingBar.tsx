import { useState } from 'react';
import { MapPin, Calendar, Clock, Navigation, ChevronUp, Plane, Luggage } from 'lucide-react';
import { AddressAutocomplete } from '@/components/AddressAutocomplete';

const RIDE_TYPES = [
  'Business Sedan (Cadillac CT6)',
  'Luxury Sedan (Mercedes S-Class)',
  'Business SUV (GMC Yukon)',
  'Luxury SUV (Cadillac Escalade)',
  'Sprinter (13 Passengers)',
  'Jet Sprinter (6 Passengers)',
];

export function BookingBar() {
  const [tripType, setTripType] = useState('Airport');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [hour, setHour] = useState('12');
  const [minute, setMinute] = useState('00');
  const [ampm, setAmPm] = useState('PM');
  const [expanded, setExpanded] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [flightNo, setFlightNo] = useState('');
  const [rideType, setRideType] = useState(RIDE_TYPES[0]);
  const [passengers, setPassengers] = useState('1');
  const [luggage, setLuggage] = useState('0');
  const [notes, setNotes] = useState('');
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expanded) {
      setExpanded(true);
      return;
    }
    if (sending) return;
    setSendStatus('idle');
    setSending(true);
    try {
      const res = await fetch('/api/booking-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tripType,
          pickup,
          dropoff,
          date,
          time: `${hour}:${minute} ${ampm}`,
          name,
          phone,
          email,
          flightNo: tripType === 'Airport' ? flightNo : '',
          rideType,
          passengers,
          luggage: `${luggage} ${luggage === '1' ? 'bag' : 'bags'}`,
          notes,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setSendStatus('success');
    } catch {
      setSendStatus('error');
    } finally {
      setSending(false);
    }
  };

  const detailFieldClass =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C9A84C]/50 focus-visible:ring-2 focus-visible:ring-[#C9A84C]/40 transition-colors';
  const detailLabelClass =
    'flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/60 mb-2';

  return (
    <section id="booking-bar" className="relative z-30 -mt-32 md:-mt-24 mb-20 px-4 md:px-6">
      <div className="container mx-auto max-w-[1100px]">
        {/* Tabs */}
        <div className="flex justify-center md:justify-start mb-3 md:mb-4 md:ml-6">
          <div className="inline-flex bg-[#111111]/90 backdrop-blur-xl border border-white/10 rounded-full p-1 shadow-2xl">
            {['Airport', 'Point to Point', 'Hourly'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  if (type !== tripType && (type === 'Hourly' || tripType === 'Hourly')) {
                    setDropoff('');
                  }
                  setTripType(type);
                }}
                aria-pressed={tripType === type}
                className={`px-5 md:px-6 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 focus:outline-none ${
                  tripType === type 
                    ? 'bg-gradient-to-r from-[#C9A84C] to-[#E2C36A] text-black shadow-md' 
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Main Bar */}
        <form onSubmit={handleSubmit}>
        <div
          className={`bg-[#111111]/90 backdrop-blur-2xl border border-white/10 p-3 md:p-2.5 shadow-2xl shadow-black/80 transition-all duration-300 ${
            expanded ? 'rounded-[2rem] md:rounded-[2rem]' : 'rounded-[2rem] md:rounded-full'
          }`}
        >
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-0">
            
            {/* Pickup */}
            <div className="flex-1 w-full md:w-auto relative flex items-center bg-white/5 md:bg-transparent rounded-2xl md:rounded-none px-4 py-3.5 md:py-2">
              <MapPin size={18} className="text-[#C9A84C] shrink-0 mr-3 md:mr-2" />
              <AddressAutocomplete
                required
                ariaLabel="Pickup location"
                placeholder="Pickup Location"
                className="w-full bg-transparent text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 rounded-md placeholder:text-white/50 text-sm md:text-base"
                value={pickup}
                onChange={setPickup}
              />
            </div>

            <div className="hidden md:block w-[1px] h-10 bg-white/10 mx-1 shrink-0"></div>

            {/* Drop-off */}
            <div className="flex-1 w-full md:w-auto relative flex items-center bg-white/5 md:bg-transparent rounded-2xl md:rounded-none px-4 py-3.5 md:py-2">
              <Navigation size={18} className="text-[#C9A84C] shrink-0 mr-3 md:mr-2" />
              {tripType === 'Hourly' ? (
                <input 
                  type="text" 
                  required
                  aria-label="Duration in hours"
                  placeholder="Duration (e.g. 4 hours)" 
                  className="w-full bg-transparent text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 rounded-md placeholder:text-white/50 text-sm md:text-base"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                />
              ) : (
                <AddressAutocomplete
                  required
                  ariaLabel="Drop-off location"
                  placeholder="Drop-off Location"
                  className="w-full bg-transparent text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 rounded-md placeholder:text-white/50 text-sm md:text-base"
                  value={dropoff}
                  onChange={setDropoff}
                />
              )}
            </div>

            <div className="hidden md:block w-[1px] h-10 bg-white/10 mx-1 shrink-0"></div>

            {/* Date */}
            <div className="w-full md:w-auto relative flex items-center bg-white/5 md:bg-transparent rounded-2xl md:rounded-none px-4 py-3.5 md:py-2">
              <Calendar size={18} className="text-[#C9A84C] shrink-0 mr-3 md:mr-2" />
              <input 
                type="date" 
                required
                aria-label="Pickup date"
                className="w-full bg-transparent text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 rounded-md text-sm md:text-base [&::-webkit-calendar-picker-indicator]:invert cursor-pointer"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="hidden md:block w-[1px] h-10 bg-white/10 mx-1 shrink-0"></div>

            {/* Time */}
            <div className="w-full md:w-auto relative flex items-center justify-between bg-white/5 md:bg-transparent rounded-2xl md:rounded-none px-4 py-3.5 md:py-2 md:pr-4">
              <div className="flex items-center gap-2 w-full">
                <Clock size={18} className="text-[#C9A84C] shrink-0 mr-1" />
                <div className="flex items-center gap-1 flex-1 md:flex-none">
                  <select 
                    value={hour} 
                    onChange={(e) => setHour(e.target.value)}
                    aria-label="Pickup hour"
                    className="bg-transparent text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 rounded-md text-sm md:text-base cursor-pointer appearance-none text-center hover:text-[#C9A84C] transition-colors"
                  >
                    {Array.from({length: 12}, (_, i) => i + 1).map(h => (
                      <option key={h} value={h.toString().padStart(2, '0')} className="bg-[#1a1a1a] text-white">
                        {h.toString().padStart(2, '0')}
                      </option>
                    ))}
                  </select>
                  <span className="text-white/50 font-medium">:</span>
                  <select 
                    value={minute} 
                    onChange={(e) => setMinute(e.target.value)}
                    aria-label="Pickup minutes"
                    className="bg-transparent text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 rounded-md text-sm md:text-base cursor-pointer appearance-none text-center hover:text-[#C9A84C] transition-colors"
                  >
                    {['00', '15', '30', '45'].map(m => (
                      <option key={m} value={m} className="bg-[#1a1a1a] text-white">
                        {m}
                      </option>
                    ))}
                  </select>
                  <select 
                    value={ampm} 
                    onChange={(e) => setAmPm(e.target.value)}
                    aria-label="AM or PM"
                    className="bg-transparent text-[#C9A84C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 rounded-md text-sm md:text-base cursor-pointer appearance-none ml-1 font-semibold"
                  >
                    <option value="AM" className="bg-[#1a1a1a] text-white">AM</option>
                    <option value="PM" className="bg-[#1a1a1a] text-white">PM</option>
                  </select>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="w-full md:w-auto mt-1 md:mt-0 shrink-0">
              {expanded ? (
                <button
                  type="button"
                  aria-expanded={true}
                  aria-controls="booking-details-panel"
                  onClick={(e) => {
                    // Prevent the browser's default click action: after React
                    // swaps this button to the "Book Ride" submit button, the
                    // default action would submit the form and re-expand.
                    e.preventDefault();
                    setExpanded(false);
                  }}
                  className="w-full md:w-auto px-8 py-4 md:py-3.5 h-full rounded-2xl md:rounded-full text-base font-semibold whitespace-nowrap border border-[#C9A84C]/60 text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-[#C9A84C]/60 focus:outline-none"
                >
                  Hide Options <ChevronUp size={18} />
                </button>
              ) : (
                <button
                  type="submit"
                  aria-expanded={false}
                  aria-controls="booking-details-panel"
                  className="w-full md:w-auto btn-gold px-8 py-4 md:py-3.5 h-full !rounded-2xl md:!rounded-full text-base font-semibold whitespace-nowrap shadow-lg shadow-[#C9A84C]/20 hover:shadow-[#C9A84C]/40 flex items-center justify-center"
                >
                  Book Ride
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Expanded details panel */}
        {expanded && (
          <div
            id="booking-details-panel"
            className="mt-3 bg-[#111111]/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-6 md:p-8 shadow-2xl shadow-black/80 animate-in fade-in slide-in-from-top-2 duration-300"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Name */}
              <div>
                <label htmlFor="bk-name" className={detailLabelClass}>Your Name</label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  className={detailFieldClass}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              {/* Email */}
              <div>
                <label htmlFor="bk-email" className={detailLabelClass}>
                  Email <span className="normal-case tracking-normal text-white/35 font-normal">(optional)</span>
                </label>
                <input
                  id="bk-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  className={detailFieldClass}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {/* Phone */}
              <div>
                <label htmlFor="bk-phone" className={detailLabelClass}>Phone</label>
                <input
                  id="bk-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="(555) 000-0000"
                  className={detailFieldClass}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              {/* Flight No (airport only) */}
              {tripType === 'Airport' && (
                <div>
                  <label htmlFor="bk-flight" className={detailLabelClass}>
                    <Plane size={13} className="text-[#C9A84C]" /> Flight No.{' '}
                    <span className="normal-case tracking-normal text-white/35 font-normal">(optional)</span>
                  </label>
                  <input
                    id="bk-flight"
                    type="text"
                    placeholder="AA1234"
                    className={detailFieldClass}
                    value={flightNo}
                    onChange={(e) => setFlightNo(e.target.value)}
                  />
                </div>
              )}
              {/* Ride Type */}
              <div>
                <label htmlFor="bk-ridetype" className={detailLabelClass}>Ride Type</label>
                <select
                  id="bk-ridetype"
                  className={`${detailFieldClass} cursor-pointer`}
                  value={rideType}
                  onChange={(e) => setRideType(e.target.value)}
                >
                  {RIDE_TYPES.map((rt) => (
                    <option key={rt} value={rt} className="bg-[#1a1a1a] text-white">{rt}</option>
                  ))}
                </select>
              </div>
              {/* Passengers */}
              <div>
                <label htmlFor="bk-passengers" className={detailLabelClass}>Passengers</label>
                <select
                  id="bk-passengers"
                  className={`${detailFieldClass} cursor-pointer`}
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                >
                  {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n} className="bg-[#1a1a1a] text-white">{n}</option>
                  ))}
                </select>
              </div>
              {/* Luggage */}
              <div>
                <label htmlFor="bk-luggage" className={detailLabelClass}>
                  <Luggage size={13} className="text-[#C9A84C]" /> Luggage
                </label>
                <select
                  id="bk-luggage"
                  className={`${detailFieldClass} cursor-pointer`}
                  value={luggage}
                  onChange={(e) => setLuggage(e.target.value)}
                >
                  {Array.from({ length: 13 }, (_, i) => i).map((n) => (
                    <option key={n} value={n} className="bg-[#1a1a1a] text-white">
                      {n} {n === 1 ? 'bag' : 'bags'}
                    </option>
                  ))}
                </select>
              </div>
              {/* Notes */}
              <div className="md:col-span-2">
                <label htmlFor="bk-notes" className={detailLabelClass}>
                  Notes <span className="normal-case tracking-normal text-white/35 font-normal">(optional)</span>
                </label>
                <input
                  id="bk-notes"
                  type="text"
                  placeholder="Special requests..."
                  className={detailFieldClass}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-6 w-full btn-gold py-4 !rounded-2xl text-base font-semibold shadow-lg shadow-[#C9A84C]/20 hover:shadow-[#C9A84C]/40 flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? 'Sending...' : 'Send Booking Request'}
            </button>
            {sendStatus === 'success' && (
              <p className="mt-4 text-center text-sm text-[#8FD694]" role="status">
                Your booking request has been sent! We&apos;ll get back to you shortly to confirm.
              </p>
            )}
            {sendStatus === 'error' && (
              <p className="mt-4 text-center text-sm text-red-400" role="alert">
                Something went wrong sending your request. Please call us at{' '}
                <a href="/book" className="underline">Contact for a quote</a>.
              </p>
            )}
          </div>
        )}
        </form>
      </div>
    </section>
  );
}
