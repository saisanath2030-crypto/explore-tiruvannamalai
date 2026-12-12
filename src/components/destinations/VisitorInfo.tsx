import { Landmark, Lightbulb, MapPin, Clock, Ticket, Bus, ScrollText } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import type { Destination } from '@/data/destinations';

interface VisitorInfoProps {
  destination: Destination;
}

const unavailable = 'Information not available yet';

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
      {cards.map((card, i) => (
        <Reveal key={card.label} delay={(i % 3) * 0.06}>
          <div className="flex h-full gap-4 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest-100">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
              <card.icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-600">
                {card.label}
              </h3>
              {card.value === unavailable ? (
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm italic text-forest-800/50">
                  <Lightbulb className="h-3.5 w-3.5" />
                  {unavailable}
                </p>
              ) : (
                <p className="mt-1.5 text-sm leading-relaxed text-forest-800/80">{card.value}</p>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
