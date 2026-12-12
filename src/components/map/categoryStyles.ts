import { divIcon } from 'leaflet';
import { Landmark, Leaf, Mountain, School, Waves } from 'lucide-react';
import { cn } from '@/lib/utils';

export const CATEGORY_STYLES: Record<
  string,
  { icon: typeof Landmark; bg: string; label: string }
> = {
  Temples: { icon: Landmark, bg: 'bg-forest-600', label: 'Temple' },
  'Hills & Mountains': { icon: Mountain, bg: 'bg-emerald2-600', label: 'Hills' },
  Waterfalls: { icon: Waves, bg: 'bg-sky-600', label: 'Waterfall' },
  'Dams & Lakes': { icon: Leaf, bg: 'bg-teal-600', label: 'Dam & Lake' },
  'Historical Places': { icon: School, bg: 'bg-amber-600', label: 'Historical' },
  Adventure: { icon: Mountain, bg: 'bg-rose-600', label: 'Adventure' },
  'Nature & Wildlife': { icon: Leaf, bg: 'bg-lime-600', label: 'Nature' },
};

function iconPath(category: string): string {
  switch (category) {
    case 'Waterfalls':
      return '<path d="M12 2c2 4 5 6.5 5 10a5 5 0 0 1-10 0c0-3.5 3-6 5-10z"/>';
    case 'Dams & Lakes':
      return '<path d="M2 14c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/><path d="M4 18c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/>';
    case 'Historical Places':
      return '<circle cx="12" cy="12" r="9"/><path d="M9 16V9l3-2 3 2v7"/>';
    default:
      return '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>';
  }
}

export function markerIcon(category: string) {
  const style = CATEGORY_STYLES[category] ?? CATEGORY_STYLES['Temples'];
  const html = document.createElement('div');
  html.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">${iconPath(category)}</svg>`;
  html.className = cn('flex items-center justify-center rounded-full shadow-md', style.bg);
  html.style.width = '34px';
  html.style.height = '34px';
  html.style.border = '2px solid white';
  return divIcon({ html, className: '', iconSize: [34, 34], iconAnchor: [17, 34] });
}
