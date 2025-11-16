import { FOOTER_NAVIGATION_LINKS } from "./constants";

export default function FooterNavigation() {
  return (
    <nav className="flex flex-wrap gap-4 md:gap-6">
      {FOOTER_NAVIGATION_LINKS.map((link, index) => (
        <a
          key={index}
          href="#"
          className="text-white hover:text-gray-300 transition-colors text-sm md:text-base"
        >
          {link}
        </a>
      ))}
    </nav>
  );
}
