interface PlaceholderPageProps {
  title: string;
  subtitle: string;
  message: string;
}

export default function PlaceholderPage({ title, subtitle, message }: PlaceholderPageProps) {
  return (
    <section className="bg-sand-50">
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="section-label">{subtitle}</span>
        <h1 className="eyebrow-title">{title}</h1>
        <p className="mt-4 max-w-xl text-forest-800/70">{message}</p>
        <a href="/" className="btn-primary mt-8">
          Back to Home
        </a>
      </div>
    </section>
  );
}
