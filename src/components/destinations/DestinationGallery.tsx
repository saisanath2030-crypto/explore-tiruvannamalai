import { useState } from 'react';
import { Expand } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Lightbox from './Lightbox';
import type { Destination } from '@/data/destinations';

interface DestinationGalleryProps {
  destination: Destination;
}

export default function DestinationGallery({ destination }: DestinationGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const images = [{ src: destination.image, alt: destination.imageAlt }, ...destination.gallery];
  const [main, ...supporting] = destination.gallery;
  const hasSupporting = supporting.length > 0;

  return (
    <section className="bg-sand-50 py-12 sm:py-16">
      <div className="container-x">
        <div className={`grid gap-4 sm:gap-5 ${hasSupporting ? 'lg:grid-cols-3' : ''}`}>
          <Reveal className={hasSupporting ? 'lg:col-span-2 lg:row-span-2' : ''}>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label="Open main photo in gallery"
              className="group relative block h-full w-full overflow-hidden rounded-3xl shadow-card ring-1 ring-forest-100"
            >
              <img
                src={destination.image}
                alt={destination.imageAlt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  hasSupporting ? 'h-64 sm:h-80 lg:h-full lg:aspect-[16/10]' : 'aspect-[16/9]'
                }`}
              />
              <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest-900 shadow-soft transition-transform duration-300 group-hover:scale-110">
                <Expand className="h-4 w-4" />
              </span>
            </button>
          </Reveal>

          {hasSupporting &&
            supporting.slice(0, 4).map((photo, i) => (
              <Reveal key={photo.src} delay={(i % 2) * 0.07}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i + 1)}
                  aria-label={`Open photo ${i + 2} in gallery`}
                  className="group block w-full overflow-hidden rounded-3xl shadow-soft ring-1 ring-forest-100"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-36 sm:aspect-auto lg:h-40"
                  />
                </button>
              </Reveal>
            ))}
        </div>

        {main && (
          <button
            type="button"
            onClick={() => setLightboxIndex(1)}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 transition-colors hover:text-emerald2-600 sm:mt-5"
          >
            <Expand className="h-4 w-4" />
            View full gallery ({images.length} photos)
          </button>
        )}
      </div>

      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
