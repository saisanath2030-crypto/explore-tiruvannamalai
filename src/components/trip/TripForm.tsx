import { Check, Loader2, MapPin, Sparkles } from 'lucide-react';
import type { TripConfig } from '@/data/tripPlanner';
import { startLocations, tripDurations, tripInterests, travelStyles } from '@/data/tripPlanner';
import { cn } from '@/lib/utils';

interface Props {
  config: TripConfig;
  onChange: (config: TripConfig) => void;
  onCreate: () => void;
  generating: boolean;
}

export default function TripForm({ config, onChange, onCreate, generating }: Props) {
  const toggleInterest = (id: string) => {
    const next = config.interestIds.includes(id)
      ? config.interestIds.filter((i) => i !== id)
      : [...config.interestIds, id];
    onChange({ ...config, interestIds: next });
  };

  return (
    <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Duration */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-forest-600">
            How long is your trip?
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {tripDurations.map((d) => (
              <button
                key={d.days}
                type="button"
                onClick={() => onChange({ ...config, days: d.days })}
                className={cn(
                  'rounded-2xl px-3 py-3 text-sm font-semibold transition-all duration-200',
                  config.days === d.days
                    ? 'bg-forest-600 text-white shadow-soft'
                    : 'bg-sand-50 text-forest-800 ring-1 ring-forest-100 hover:bg-forest-50'
                )}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Starting location */}
        <div>
          <label
            htmlFor="trip-start"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-forest-600"
          >
            <MapPin className="h-3.5 w-3.5" />
            Starting location
          </label>
          <select
            id="trip-start"
            value={config.startLocation}
            onChange={(e) => onChange({ ...config, startLocation: e.target.value })}
            className="mt-3 w-full rounded-2xl border-0 bg-sand-50 px-4 py-3 text-sm font-medium text-forest-900 ring-1 ring-forest-100 focus:outline-none focus:ring-2 focus:ring-forest-500"
          >
            {startLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Interests */}
      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-forest-600">
          What are you drawn to?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {tripInterests.map((interest) => {
            const active = config.interestIds.includes(interest.id);
            return (
              <button
                key={interest.id}
                type="button"
                onClick={() => toggleInterest(interest.id)}
                aria-pressed={active}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-emerald2-600 text-white shadow-soft'
                    : 'bg-sand-50 text-forest-800 ring-1 ring-forest-100 hover:bg-forest-50'
                )}
              >
                {active && <Check className="h-3.5 w-3.5" />}
                {interest.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Travel style */}
      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-forest-600">
          Travel style
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {travelStyles.map((style) => {
            const active = config.styleId === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => onChange({ ...config, styleId: style.id })}
                aria-pressed={active}
                className={cn(
                  'rounded-2xl p-4 text-left transition-all duration-200',
                  active
                    ? 'bg-forest-50 ring-2 ring-forest-500'
                    : 'bg-sand-50 ring-1 ring-forest-100 hover:bg-forest-50'
                )}
              >
                <span
                  className={cn(
                    'block text-sm font-semibold',
                    active ? 'text-forest-800' : 'text-forest-900'
                  )}
                >
                  {style.label}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-forest-800/60">
                  {style.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onCreate}
        disabled={generating}
        className="btn-primary mt-8 w-full justify-center py-4 text-base disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-10"
      >
        {generating ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Creating your trip…
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Create My Trip
          </>
        )}
      </button>
    </div>
  );
}
