import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FLEET_VEHICLES, SHOWROOMS } from '../data/fleet';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(
    `${FLEET_VEHICLES[0].brand} ${FLEET_VEHICLES[0].model}`
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please include brief itinerary details or questions.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-3">
          Private Concierge
        </p>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] text-[#F5F5F2] text-balance">
          Speak With Our <span className="gold-text-gradient">Dispatch Desk</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Request custom multi-vehicle itineraries, private aviation tarmac transfers,
          long-term executive leasing, or bespoke marque sourcing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Contact Form */}
        <div className="lg:col-span-7 bg-[#121216] border border-white/[0.08] rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-10 text-center max-w-md mx-auto"
            >
              <div className="w-14 h-14 rounded-full bg-[#DFBD69]/15 border border-[#DFBD69]/40 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-7 h-7 text-[#DFBD69]" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#F5F5F2] mb-2.5">
                Concierge Inquiry Received
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed mb-7">
                Thank you, {name}. A dedicated specialist will contact you at{' '}
                <span className="text-zinc-200">{email}</span> within 15 minutes regarding
                your {interest} inquiry.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="gold-gradient-bg text-[#09090B] text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-400 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Beaumont"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-400 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@domain.com"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-zinc-400 mb-2"
                  >
                    Direct Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (310) 555-0194"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-medium text-zinc-400 mb-2"
                  >
                    Vehicle or Service Interest
                  </label>
                  <select
                    id="contact-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] focus:outline-none focus:border-[#DFBD69]"
                  >
                    {FLEET_VEHICLES.map((v) => (
                      <option
                        key={v.id}
                        value={`${v.brand} ${v.model}`}
                        className="bg-[#121216]"
                      >
                        {v.brand} {v.model}
                      </option>
                    ))}
                    <option value="Executive Chauffeur Fleet" className="bg-[#121216]">
                      Executive Chauffeur Fleet
                    </option>
                    <option value="Private Aviation Tarmac Transfer" className="bg-[#121216]">
                      Private Aviation Tarmac Transfer
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-400 mb-2"
                >
                  Itinerary &amp; Delivery Requirements
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred delivery city, dates, flight tail number, or special requests..."
                  className="w-full p-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69] resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="gold-gradient-bg text-[#09090B] font-semibold text-sm h-12 px-7 rounded-lg cursor-pointer transition-shadow hover:shadow-[0_0_24px_rgba(223,189,105,0.28)]"
              >
                Send Concierge Request
              </motion.button>
            </form>
          )}
        </div>

        {/* Direct Dispatch & Showrooms */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#121216] border border-white/[0.08] rounded-2xl p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#F5F5F2]">
              Direct Concierge Lines
            </h2>
            <div className="space-y-3 text-sm text-zinc-300 tabular-nums">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#DFBD69] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#F5F5F2]">+1 (310) 555-0194</p>
                  <p className="text-xs text-zinc-400">24/7 Priority Dispatch</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#DFBD69] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#F5F5F2]">concierge@uniqueplusrent.com</p>
                  <p className="text-xs text-zinc-400">Average response under 15 minutes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#DFBD69] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#F5F5F2]">Daily, 24 Hours</p>
                  <p className="text-xs text-zinc-400">
                    Overnight private jet arrivals accommodated
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#121216] border border-white/[0.08] rounded-2xl p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#F5F5F2]">
              Showroom Lounges
            </h2>
            <div className="space-y-4">
              {SHOWROOMS.map((hub) => (
                <div
                  key={hub.city}
                  className="pt-3 first:pt-0 border-t first:border-t-0 border-white/[0.07]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#F5F5F2] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#DFBD69]" />
                      {hub.city}
                    </p>
                    <span className="text-xs text-zinc-500">{hub.airportCode}</span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">{hub.address}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
