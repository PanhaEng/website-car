import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  ABOUT_IMAGE,
  CLIENT_TESTIMONIALS,
  HERO_METRICS,
  SERVICE_STANDARDS,
  SHOWROOMS,
  type PageId,
} from '../data/fleet';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export function AboutPage({ onNavigate, onOpenBooking }: AboutPageProps) {
  return (
    <div className="pt-28 pb-16">
      {/* Intro Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-3">
              Our Heritage
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.08] text-[#F5F5F2] text-balance">
              Redefining the <span className="gold-text-gradient">Luxury</span> Rental
              Experience
            </h1>
            <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Since 2016, Unique Plus Rent has replaced traditional rental counters with
              private-club automotive curation. Every vehicle in our portfolio is specified
              direct from factory ateliers in bespoke colorways and maintained to collector
              grade.
            </p>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Whether coordinating an executive roadshow in Los Angeles, a summer weekend
              in Monaco, or a tarmac-to-villa arrival in Miami, our dispatch specialists
              orchestrate every detail quietly behind the scenes.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 pt-7 border-t border-white/[0.08] tabular-nums">
              {HERO_METRICS.map((item) => (
                <div key={item.label}>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFBD69]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenBooking}
                className="gold-gradient-bg text-[#09090B] text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer"
              >
                Reserve a Vehicle
              </motion.button>
              <button
                type="button"
                onClick={() => onNavigate('fleet')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 text-sm font-medium text-zinc-200 hover:border-[#DFBD69]/50 hover:text-[#DFBD69] transition-colors cursor-pointer"
              >
                <span>Browse Fleet</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/[0.08] min-h-[340px]">
            <ResilientImage
              src={ABOUT_IMAGE}
              alt="Unique Plus luxury Mercedes-Benz flagship parked at architectural glass pavilion"
              className="w-full h-full lg:h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Editorial Service Standards */}
      <section className="mt-20 py-20 bg-[#0C0C0F] border-y border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-2.5">
              Service Protocol
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-semibold text-[#F5F5F2] text-balance">
              Four Pillars of Private Mobility
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_STANDARDS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#121216] border border-white/[0.08] rounded-xl p-7"
              >
                <p className="font-serif text-xl text-[#DFBD69] tabular-nums mb-3">
                  {pillar.index}.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#F5F5F2] mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Showrooms & Client Proof */}
      <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-2.5">
            Global Lounges
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-semibold text-[#F5F5F2]">
            Showrooms &amp; Private Aviation Hubs
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {SHOWROOMS.map((hub) => (
            <div
              key={hub.city}
              className="bg-[#121216] border border-white/[0.08] rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#DFBD69] mb-1.5">
                  {hub.airportCode}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#F5F5F2] mb-2.5">
                  {hub.city}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{hub.address}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/[0.07] space-y-1 text-xs text-zinc-400 tabular-nums">
                <p>{hub.hours}</p>
                <p className="text-zinc-200 font-medium">{hub.phone}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-[#121216] border border-white/[0.08] rounded-xl p-6 flex flex-col justify-between"
            >
              <p className="text-sm text-zinc-300 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-white/[0.07]">
                <p className="text-sm font-semibold text-[#F5F5F2]">{item.name}</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {item.role}, {item.organization}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
