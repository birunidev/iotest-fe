"use client";

import { useTranslations } from "next-intl";

interface BookAppointmentButtonProps {
  className?: string;
  onClick?: () => void;
}

export default function BookAppointmentButton({
  className = "",
  onClick,
}: BookAppointmentButtonProps) {
  const t = useTranslations();

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 border border-white rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap flex-shrink-0 ${className}`}
    >
      {t("navigation.bookAppointment")}
    </button>
  );
}
