import { Landmark, Lightbulb, MapPin, Clock, Ticket, Bus, ScrollText, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import type { Destination } from '@/data/destinations';

interface VisitorInfoProps {
  destination: Destination;
}

const unavailable = 'Information not verified yet';

export default function VisitorInfo({ destination }: VisitorInfoProps) {
  const info = destination.visitorInfo;
  const cards = [
    { icon: MapPin, label: 'Location', value: info.location },
    { icon: Bus, label: 'How to reach', value: info.howToReach },
    { icon: Clock, label: 'Best time to visit', value: info.bestTime },
    { icon: Ticket, label: 'Entry fee', value: info.entryFee },
    { icon: Landmark, label: 'Opening hours', value: info.openingHours },
    { icon: ScrollText, label: 'Visitor guidelines', value: info.guidelines },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, i) => {
        const missing = card.value === unavailable || card.value.trim() === '';
        return (
          <Reveal key={card.label} delay={(i % 3) * 0.06}>
            <div className="flex h-full flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest-100 transition-shadow duration-300 hover:shadow-card sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-600 text-white">
                  <card.icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-600">
                  {card.label}
                </h3>
              </div>
              {missing ? (
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm italic text-forest-800/50">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                  {unavailable}
                </p>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-forest-800/80">{card.value}</p>
              )}
            </div>
          </Reveal>
        );
      })}
      {info.guidelines && info.guidelines !== unavailable && (
        <Reveal delay={0.1} className="sm:col-span-2 lg:col-span-3">
          <div className="flex items-start gap-4 rounded-3xl bg-forest-50 p-5 ring-1 ring-forest-100 sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald2-600 text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-600">
                Visitor guidelines
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-forest-800/80">{info.guidelines}</p>
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}
