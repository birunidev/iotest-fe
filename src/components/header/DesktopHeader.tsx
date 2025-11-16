"use client";

import Logo from "./Logo";
import NavigationLinks from "./NavigationLinks";
import SearchButton from "./SearchButton";
import BookAppointmentButton from "./BookAppointmentButton";
import LanguageSwitcher from "./LanguageSwitcher";

interface DesktopHeaderProps {
  selectedLanguage: string;
  onLanguageChange: (code: string) => void;
}

export default function DesktopHeader({
  selectedLanguage,
  onLanguageChange,
}: DesktopHeaderProps) {
  return (
    <header className="hidden md:block text-white">
      <nav className="container mx-auto px-4 xl:px-12 py-4 flex items-center justify-between relative">
        <Logo />

        <NavigationLinks variant="desktop" />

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
