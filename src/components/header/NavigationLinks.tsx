"use client";

import { ServiceItem } from "@/api/types";
import { useState, useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { navigationItems } from "./constants";
import ServicesMegaMenu from "./ServicesMegaMenu";
import Link from "next/link";

interface NavigationLinksProps {
  variant?: "desktop" | "mobile";
  services: ServiceItem[];
  onLinkClick?: () => void;
}

export default function NavigationLinks({
  variant = "desktop",
  services,
  onLinkClick,
}: NavigationLinksProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const t = useTranslations();

  useOnClickOutside(servicesDropdownRef as React.RefObject<HTMLElement>, () => {
    if (isServicesOpen && variant === "desktop") {
      setIsServicesOpen(false);
    }
  });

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
                  services={services}
                  variant="mobile"
                />
              </div>
            );
          }

          return (
            <Link
              key={index}
              href={item.href}
              className="hover:opacity-80 transition-opacity"
              onClick={onLinkClick}
            >
              {t(item.labelKey)}
            </Link>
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
            <div key={index} ref={servicesDropdownRef}>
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
                services={services}
                variant="desktop"
              />
            </div>
          );
        }

        return (
          <Link
            key={index}
            href={item.href}
            className="hover:opacity-80 transition-opacity"
          >
            {t(item.labelKey)}
          </Link>
        );
      })}
    </div>
  );
}
