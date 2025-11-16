"use client";

import NavigationLinks from "./NavigationLinks";
import BookAppointmentButton from "./BookAppointmentButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="mt-4 pb-4 border-t border-white/20 pt-4">
      <NavigationLinks variant="mobile" onLinkClick={onClose} />
      <BookAppointmentButton className="mt-2 text-start" onClick={onClose} />
    </div>
  );
}
