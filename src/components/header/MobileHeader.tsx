"use client";

import { ServiceItem } from "@/api/types";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import SearchButton from "./SearchButton";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

interface MobileHeaderProps {
  selectedLanguage: string;
  onLanguageChange: (code: string) => void;
  services: ServiceItem[];
}

export default function MobileHeader({
  selectedLanguage,
  onLanguageChange,
  services,
}: MobileHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="md:hidden text-white">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo className="text-lg" />

          <div className="flex items-center gap-4">
            <SearchButton />
            <LanguageSwitcher
              selectedLanguage={selectedLanguage}
              onLanguageChange={onLanguageChange}
              variant="mobile"
            />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover:opacity-80 transition-opacity"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <MobileMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          services={services}
        />
      </nav>
    </header>
  );
}
