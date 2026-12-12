interface BadgeProps {
  children: React.ReactNode;
  tone?: 'green' | 'light' | 'sand';
}

const tones: Record<NonNullable<BadgeProps['tone']>, string> = {
  green: 'bg-forest-100 text-forest-800',
  light: 'bg-white/85 text-forest-900 backdrop-blur-sm',
  sand: 'bg-sand-100 text-sand-800',
};

export default function Badge({ children, tone = 'green' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
