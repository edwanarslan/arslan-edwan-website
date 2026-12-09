import { useState } from 'react';
import { Phone, Mail, Clock, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Airport Transfer',
    date: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Reservation Inquiry: ${formData.service} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService Requested: ${formData.service}\nDate: ${formData.date}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:info@arslanedwan.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <div className="bg-card-luxe rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-[#C9A84C]/20">
          
          {/* Contact Info Side */}
          <div className="w-full lg:w-2/5 p-10 md:p-16 bg-[#0a0a0a] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.1),transparent_50%)]"></div>
            
            <div className="relative z-10 mb-12">
              <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Get in Touch</span>
              <h2 className="font-serif text-4xl mb-6">Plan Your Ride</h2>
              <p className="text-white/60 font-light text-sm leading-relaxed">
                Request your chauffeured transportation by email or phone. A submitted inquiry does not confirm a reservation.
              </p>
            </div>
            
            <div className="relative z-10 space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white/5 rounded-full text-gold group-hover:bg-gold group-hover:text-black transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/50 mb-1">Call Us</p>
                  <a href="tel:+17184967602" className="text-xl font-serif text-white hover:text-gold transition-colors">
                    (718) 496-7602
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white/5 rounded-full text-gold group-hover:bg-gold group-hover:text-black transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/50 mb-1">Email Us</p>
                  <a href="mailto:info@arslanedwan.com" className="text-lg font-light text-white hover:text-gold transition-colors">
                    info@arslanedwan.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-full text-gold">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/50 mb-1">Operating Hours</p>
                  <p className="text-lg font-light text-white">
                    Advance reservations by request
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-3/5 p-10 md:p-16 bg-black/40 backdrop-blur-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="ct-name" className="block text-xs uppercase tracking-wider text-white/50 mb-2">Full Name</label>
                  <input 
                    id="ct-name" type="text" name="name" required autoComplete="name"
                    className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                    onChange={handleChange} value={formData.name}
                  />
                </div>
                <div>
                  <label htmlFor="ct-phone" className="block text-xs uppercase tracking-wider text-white/50 mb-2">Phone Number</label>
                  <input 
                    id="ct-phone" type="tel" name="phone" required autoComplete="tel"
                    className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                    onChange={handleChange} value={formData.phone}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="ct-email" className="block text-xs uppercase tracking-wider text-white/50 mb-2">Email Address</label>
                  <input 
                    id="ct-email" type="email" name="email" required autoComplete="email"
                    className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                    onChange={handleChange} value={formData.email}
                  />
                </div>
                <div>
                  <label htmlFor="ct-service" className="block text-xs uppercase tracking-wider text-white/50 mb-2">Service</label>
                  <select 
                    id="ct-service" name="service"
                    className="w-full bg-[#111] border-b border-white/20 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                    onChange={handleChange} value={formData.service}
                  >
                    <option>Airport Transfer</option>
                    <option>Corporate / Black Car</option>
                    <option>Wedding</option>
                    <option>Prom / Formal</option>
                    <option>Hourly Charter</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ct-date" className="block text-xs uppercase tracking-wider text-white/50 mb-2">Date of Service</label>
                <input 
                  id="ct-date" type="date" name="date" required
                  className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:outline-none focus:border-gold transition-colors [&::-webkit-calendar-picker-indicator]:invert"
                  onChange={handleChange} value={formData.date}
                />
              </div>

              <div>
                <label htmlFor="ct-message" className="block text-xs uppercase tracking-wider text-white/50 mb-2">Additional Details</label>
                <textarea 
                  id="ct-message" name="message" rows={3}
                  placeholder="Pickup/drop-off locations, number of passengers, flight numbers..."
                  className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:outline-none focus:border-gold transition-colors resize-none placeholder:text-white/20"
                  onChange={handleChange} value={formData.message}
                ></textarea>
              </div>

              <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2 mt-4">
                <span>Compose Inquiry Email</span>
                <Send size={16} />
              </button>
              <p className="text-white/60 text-sm leading-relaxed">Your email app will open with your details. You must send the email to submit your inquiry; no reservation is confirmed automatically.</p>
              <p className="text-sm"><a className="text-gold underline underline-offset-4" href="/book">Need more options? Open the full quote request form for flights, vehicle choice, child seats and accessibility.</a></p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}