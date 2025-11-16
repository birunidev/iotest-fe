"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";
import { useServices } from "./use-services";

export default function Header() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState(
    router.locale || "en"
  );
  const [isScrolled, setIsScrolled] = useState(false);

  const services = useServices();

  useEffect(() => {
    if (router.locale) {
      setTimeout(() => {
        setSelectedLanguage(router.locale || "en");
      }, 0);
    }
  }, [router.locale]);

  useEffect(() => {
    const checkIsMobile = () => window.innerWidth < 768;
    const updateScrolled = () => {
      if (checkIsMobile()) {
        setIsScrolled(true);
      } else {
        setIsScrolled(window.scrollY > 100);
      }
    };

    updateScrolled();

    window.addEventListener("scroll", updateScrolled);
    window.addEventListener("resize", updateScrolled);

    return () => {
      window.removeEventListener("scroll", updateScrolled);
      window.removeEventListener("resize", updateScrolled);
    };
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
        services={services}
      />
      <MobileHeader
        selectedLanguage={selectedLanguage}
        onLanguageChange={handleLanguageChange}
        services={services}
      />
    </div>
  );
}
