interface ClientHeaderProps {
  title: string;
  description: string;
}

export default function ClientHeader({
  title,
  description,
}: ClientHeaderProps) {
  return (
    <div className="mb-8 md:mb-12 lg:mb-16">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
        {title}
      </h2>
      <p className="text-white/80 text-sm md:text-base lg:text-lg max-w-3xl leading-relaxed">
        {description}
      </p>
    </div>
  );
}
