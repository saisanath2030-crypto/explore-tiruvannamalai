interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span
        className={`section-label ${centered ? 'justify-center' : 'section-label-line'} ${
          light ? 'text-emerald2-300' : ''
        }`}
      >
        {label}
      </span>
      <h2 className={`eyebrow-title ${light ? 'text-white' : ''}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg ${light ? 'text-white/75' : 'text-forest-800/70'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
