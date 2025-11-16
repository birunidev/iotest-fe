"use client";

import { useTranslations } from "next-intl";
import { services } from "./constants";

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  variant?: "desktop" | "mobile";
}

export default function ServicesMegaMenu({
  isOpen,
  onClose,
  variant = "desktop",
}: ServicesMegaMenuProps) {
  const t = useTranslations("header.services");

  if (!isOpen) return null;

  if (variant === "mobile") {
    return (
      <div className="mt-2 ps-4 flex flex-col gap-2">
        {services.map((service, index) => (
          <a
            key={index}
            href="#"
            className="text-sm hover:opacity-80 transition-opacity"
            onClick={onClose}
          >
            {t(service)}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="absolute top-8 start-1/2 transform -translate-x-1/2 mt-2 bg-[#4b2616] p-8 rounded-lg shadow-xl z-50 min-w-[1380px]">
      <div className="grid grid-cols-4 gap-6">
        {services.map((service, index) => (
          <a
            key={index}
            href="#"
            className="hover:opacity-80 transition-opacity text-base"
          >
            {t(service)}
          </a>
        ))}
      </div>
    </div>
  );
}
