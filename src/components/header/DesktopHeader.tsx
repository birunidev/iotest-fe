"use client";

import { ServiceItem } from "@/api/types";
import Logo from "./Logo";
import NavigationLinks from "./NavigationLinks";
import SearchButton from "./SearchButton";
import BookAppointmentButton from "./BookAppointmentButton";
import LanguageSwitcher from "./LanguageSwitcher";

interface DesktopHeaderProps {
  selectedLanguage: string;
  onLanguageChange: (code: string) => void;
  services: ServiceItem[];
}

export default function DesktopHeader({
  selectedLanguage,
  onLanguageChange,
  services,
}: DesktopHeaderProps) {
  return (
    <header className="hidden md:block text-white">
      <nav className="container mx-auto px-4 xl:px-12 py-4 flex items-center relative">
        <Logo wrapperClassName="flex-shrink-0" />

        <div className="flex-1 flex justify-center">
          <NavigationLinks variant="desktop" services={services} />
        </div>

        <div className="flex items-center gap-6 flex-shrink-0">
          <SearchButton />
          <BookAppointmentButton />
          <LanguageSwitcher
            selectedLanguage={selectedLanguage}
            onLanguageChange={onLanguageChange}
            variant="desktop"
          />
        </div>
      </nav>
    </header>
  );
}
