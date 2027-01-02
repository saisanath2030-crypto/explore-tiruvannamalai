import { CalendarDays, Users } from 'lucide-react';
import { tripInterests, type TripConfig, type TripInterest } from '@/data/tripPlanner';
import { cn } from '@/lib/utils';

interface TripFormProps {
  config: TripConfig;
  onChange: (config: TripConfig) => void;
}

export default function TripForm({ config, onChange }: TripFormProps) {
  const toggleInterest = (id: TripInterest) => {
    const has = config.interests.includes(id);
    onChange({
      ...config,
      interests: has ? config.interests.filter((i) => i !== id) : [...config.interests, id],
    });
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <label className="block">
        <span className="flex items-center gap-2 text-sm font-semibold text-forest-900">
          <CalendarDays className="h-4 w-4 text-forest-600" />
          Travel start date
        </span>
        <input
          type="date"
          value={config.startDate}
          min={new Date().toISOString().slice(0, 10)}
          onChange={(e) => onChange({ ...config, startDate: e.target.value })}
          className="mt-2 w-full rounded-2xl border-0 bg-white px-4 py-3 text-sm text-forest-950 ring-1 ring-forest-100 transition-shadow focus:outline-none focus:ring-2 focus:ring-forest-500"
        />
      </label>

      <label className="block">
        <span className="flex items-center gap-2 text-sm font-semibold text-forest-900">
          <Users className="h-4 w-4 text-forest-600" />
          Number of travellers
        </span>
        <input
          type="number"
          min={1}
          max={30}
          value={config.travellers}
          onChange={(e) =>
            onChange({ ...config, travellers: Math.max(1, Math.min(30, Number(e.target.value) || 1)) })
          }
          className="mt-2 w-full rounded-2xl border-0 bg-white px-4 py-3 text-sm text-forest-950 ring-1 ring-forest-100 transition-shadow focus:outline-none focus:ring-2 focus:ring-forest-500"
        />
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-forest-900">Days (1–7)</span>
        <input
          type="range"
          min={1}
          max={7}
          value={config.days}
          onChange={(e) => onChange({ ...config, days: Number(e.target.value) })}
          className="mt-4 w-full accent-forest-600"
        />
        <span className="mt-1 block text-sm font-medium text-forest-700">
          {config.days} {config.days === 1 ? 'day' : 'days'}
        </span>
      </label>

      <div className="sm:col-span-2">
        <span className="text-sm font-semibold text-forest-900">Travel interests</span>
        <div className="mt-3 flex flex-wrap gap-2">
          {tripInterests.map((interest) => {
            const active = config.interests.includes(interest.id);
            return (
              <button
                key={interest.id}
                type="button"
                onClick={() => toggleInterest(interest.id)}
                aria-pressed={active}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium ring-1 transition-all duration-200',
                  active
                    ? 'bg-forest-600 text-white ring-forest-600'
                    : 'bg-white text-forest-800/75 ring-forest-100 hover:bg-forest-50 hover:text-forest-900'
                )}
              >
                {interest.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
