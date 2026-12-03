import type { PageId } from '../data/fleet';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#070709] border-t border-white/[0.08] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD69] rounded-md"
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-md gold-gradient-bg flex items-center justify-center font-serif font-bold text-sm text-[#09090B]"
              >
                U
              </span>
              <span className="font-serif text-xl font-semibold text-[#F5F5F2]">
                Unique <span className="text-[#DFBD69]">Plus</span>
              </span>
            </button>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-sm">
              Private luxury, exotic, and executive fleet rentals across Beverly Hills,
              Miami Beach, Monaco, and Dubai with 24/7 concierge delivery.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-wider text-zinc-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'fleet', label: 'Curated Fleet' },
                  { id: 'about', label: 'About Unique Plus' },
                  { id: 'contact', label: 'Concierge & Contact' },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#DFBD69] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge Direct Column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-wider text-zinc-300 mb-4">
              24/7 Private Concierge
            </h4>
            <div className="space-y-2 text-sm text-zinc-400 tabular-nums">
              <p>Beverly Hills · +1 (310) 555-0194</p>
              <p>concierge@uniqueplusrent.com</p>
              <p className="text-zinc-500">442 N Rodeo Drive, Beverly Hills, CA</p>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-5 inline-flex items-center text-sm font-medium text-[#DFBD69] hover:text-[#F0D78C] transition-colors cursor-pointer"
            >
              Reserve a vehicle directly &rarr;
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} Unique Plus Rent. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Insured Fleet · Chauffeur Available</span>
            <span>Private Aviation Tarmac Handover</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
