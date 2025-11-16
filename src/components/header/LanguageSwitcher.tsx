"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { useRouter } from "next/router";

const languages = [
  { code: "en", name: "English" },
  { code: "ar", name: "العربية" },
];

interface LanguageSwitcherProps {
  selectedLanguage: string;
  onLanguageChange: (code: string) => void;
  variant?: "desktop" | "mobile";
}

export default function LanguageSwitcher({
  selectedLanguage,
  onLanguageChange,
  variant = "desktop",
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const currentLanguage = languages.find(
    (lang) => lang.code === selectedLanguage
  );

  const handleLanguageChange = (code: string) => {
    onLanguageChange(code);
    setIsOpen(false);

    // Change locale using Next.js router
    router.push(router.asPath, router.asPath, { locale: code });
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Handle keydown "Escape" to close
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const buttonClass =
    variant === "mobile"
      ? "flex items-center gap-1 hover:opacity-80 transition-opacity"
      : "flex items-center gap-2 hover:opacity-80 transition-opacity";

  const globeSize = variant === "mobile" ? 18 : 20;

  return (
    <div className="relative" ref={containerRef}>
      <button
        className={buttonClass}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Globe size={globeSize} />
        <span className="text-sm">
          {variant === "mobile"
            ? selectedLanguage.toUpperCase()
            : currentLanguage?.name || "EN"}
        </span>
        {variant === "desktop" && <ChevronDown size={16} />}
      </button>
      {isOpen && (
        <div className="absolute top-full end-0 mt-2 bg-[#4B2615] border border-white/20 rounded-lg shadow-xl z-50 min-w-[120px] overflow-hidden">
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              onClick={() => handleLanguageChange(language.code)}
              className={`w-full text-start px-4 py-2 hover:bg-white/10 transition-colors ${
                selectedLanguage === language.code ? "bg-white/5" : ""
              }`}
            >
              {language.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
