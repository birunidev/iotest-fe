import { IconBrandWhatsapp, IconPhone, IconMail } from "@tabler/icons-react";

interface ContactIconsProps {
  whatsapp?: string;
  phone?: string;
  email?: string;
}

export default function ContactIcons({
  whatsapp,
  phone,
  email,
}: ContactIconsProps) {
  return (
    <div className="flex items-center justify-center gap-4 mt-4">
      {whatsapp && (
        <a
          href={whatsapp}
          aria-label="WhatsApp"
          className="text-gray-700 hover:text-[#4B2615] transition-colors"
        >
          <IconBrandWhatsapp className="w-5 h-5" />
        </a>
      )}
      {phone && (
        <a
          href={phone}
          aria-label="Phone"
          className="text-gray-700 hover:text-[#4B2615] transition-colors"
        >
          <IconPhone className="w-5 h-5" />
        </a>
      )}
      {email && (
        <a
          href={email}
          aria-label="Email"
          className="text-gray-700 hover:text-[#4B2615] transition-colors"
        >
          <IconMail className="w-5 h-5" />
        </a>
      )}
    </div>
  );
}
