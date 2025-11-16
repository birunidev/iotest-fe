interface LogoProps {
  className?: string;
  wrapperClassName?: string;
}

export default function Logo({
  className = "",
  wrapperClassName = "",
}: LogoProps) {
  return (
    <div className={`flex-shrink-0 ${wrapperClassName}`}>
      <a
        href="#"
        className={`text-xl font-semibold hover:opacity-80 transition-opacity ${className}`}
      >
        Logo
      </a>
    </div>
  );
}
