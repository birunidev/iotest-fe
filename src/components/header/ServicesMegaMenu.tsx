"use client";

import { ServiceItem } from "@/api/types";
import Link from "next/link";
import { useRouter } from "next/router";

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceItem[];
  variant?: "desktop" | "mobile";
}

export default function ServicesMegaMenu({
  isOpen,
  onClose,
  services,
  variant = "desktop",
}: ServicesMegaMenuProps) {
  const router = useRouter();

  if (!isOpen || !services.length) return null;

  if (variant === "mobile") {
    return (
      <div className="mt-2 ps-4 flex flex-col gap-2">
        {services.map((service) => (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            locale={router.locale}
            className="text-sm hover:opacity-80 transition-opacity"
            onClick={onClose}
          >
            {service.title}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 mt-2 bg-[#4b2616] p-8 rounded-lg shadow-xl z-50 min-w-[1380px]">
      <div className="grid grid-cols-4 gap-6">
        {services.map((service) => (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            locale={router.locale}
            className="hover:opacity-80 transition-opacity text-base"
            onClick={onClose}
          >
            {service.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
