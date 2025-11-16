"use client";

import { ServiceItem } from "@/api/types";
import NavigationLinks from "./NavigationLinks";
import BookAppointmentButton from "./BookAppointmentButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceItem[];
}

export default function MobileMenu({
  isOpen,
  onClose,
  services,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="mt-4 pb-4 border-t border-white/20 pt-4">
      <NavigationLinks
        variant="mobile"
        services={services}
        onLinkClick={onClose}
      />
      <BookAppointmentButton className="mt-2 text-start" onClick={onClose} />
    </div>
  );
}
