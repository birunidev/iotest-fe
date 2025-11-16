interface TeamHeaderProps {
  title: string;
  description: string;
}

export default function TeamHeader({ title, description }: TeamHeaderProps) {
  return (
    <div className="text-center mb-8 md:mb-12">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#4B2615] mb-4 md:mb-6">
        {title}
      </h2>
      <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-3xl mx-auto px-4">
        {description}
      </p>
    </div>
  );
}
