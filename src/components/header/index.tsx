"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";

export default function Header() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState(
    router.locale || "en"
  );
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (router.locale) {
      setSelectedLanguage(router.locale);
    }
  }, [router.locale]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLanguageChange = (code: string) => {
    setSelectedLanguage(code);
    router.push(router.asPath, router.asPath, { locale: code });
  };

  return (
    <div
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#4B2615]" : ""
      }`}
    >
      <DesktopHeader
        selectedLanguage={selectedLanguage}
        onLanguageChange={handleLanguageChange}
      />
      <MobileHeader
        selectedLanguage={selectedLanguage}
        onLanguageChange={handleLanguageChange}
      />
    </div>
  );
}
