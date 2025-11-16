interface BookAppointmentButtonProps {
  className?: string;
  onClick?: () => void;
}

export default function BookAppointmentButton({
  className = "",
  onClick,
}: BookAppointmentButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 border border-white rounded-lg hover:bg-white/10 transition-colors ${className}`}
    >
      Book Appointment
    </button>
  );
}
