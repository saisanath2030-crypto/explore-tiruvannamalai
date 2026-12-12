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

  return (
    <section className="bg-sand-50 py-14 sm:py-18 lg:py-20">
      <div className="container-x">
        <Reveal>
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label="Open main photo in gallery"
            className="group relative block w-full overflow-hidden rounded-4xl shadow-card ring-1 ring-forest-100"
          >
            <img
              src={destination.image}
              alt={destination.imageAlt}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-forest-900 shadow-soft transition-transform duration-300 group-hover:scale-110">
              <Expand className="h-5 w-5" />
            </span>
          </button>
        </Reveal>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          {destination.gallery.map((photo, i) => (
            <Reveal key={photo.src} delay={(i % 3) * 0.07}>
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
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </button>
            </Reveal>
          ))}
        </div>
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
