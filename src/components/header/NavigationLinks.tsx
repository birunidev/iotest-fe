"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { navigationItems } from "./constants";
import ServicesMegaMenu from "./ServicesMegaMenu";

interface NavigationLinksProps {
  variant?: "desktop" | "mobile";
  onLinkClick?: () => void;
}

export default function NavigationLinks({
  variant = "desktop",
  onLinkClick,
}: NavigationLinksProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const t = useTranslations();

  if (variant === "mobile") {
    return (
      <div className="flex flex-col gap-4">
        {navigationItems.map((item, index) => {
          if (item.hasDropdown) {
            return (
              <div key={index}>
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center justify-between w-full hover:opacity-80 transition-opacity"
                >
                  <span>{t(item.labelKey)}</span>
                  <ChevronDown
                    size={16}
                    className={`transform transition-transform ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <ServicesMegaMenu
                  isOpen={isServicesOpen}
                  onClose={() => {
                    setIsServicesOpen(false);
                    onLinkClick?.();
                  }}
                  variant="mobile"
                />
              </div>
            );
          }

          return (
            <a
              key={index}
              href={item.href}
              className="hover:opacity-80 transition-opacity"
              onClick={onLinkClick}
            >
              {t(item.labelKey)}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-8">
      {navigationItems.map((item, index) => {
        if (item.hasDropdown) {
          return (
            <div key={index} className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="hover:opacity-80 transition-opacity cursor-pointer flex items-center gap-1"
              >
                {t(item.labelKey)}
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    isServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <ServicesMegaMenu
                isOpen={isServicesOpen}
                onClose={() => setIsServicesOpen(false)}
                variant="desktop"
              />
            </div>
          );
        }

        return (
          <a
            key={index}
            href={item.href}
            className="hover:opacity-80 transition-opacity"
          >
            {t(item.labelKey)}
          </a>
        );
      })}
    </div>
  );
}
