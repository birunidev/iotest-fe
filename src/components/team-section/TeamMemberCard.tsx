import Image from "next/image";
import { TeamMember } from "./types";
import ContactIcons from "./ContactIcons";

interface TeamMemberCardProps {
  member: TeamMember;
}

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div className="flex flex-col items-center w-full max-w-[300px] mx-auto">
      {/* Image Container */}
      <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden bg-[#4B2615]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 300px"
        />
      </div>

      {/* Name */}
      <h3 className="text-lg md:text-xl font-medium text-[#4B2615] mb-2 text-center">
        {member.name}
      </h3>

      {/* Position */}
      <p className="text-sm md:text-base text-gray-600 text-center">
        {member.position}
      </p>

      {/* Contact Icons */}
      <ContactIcons
        whatsapp={member.whatsapp}
        phone={member.phone}
        email={member.email}
      />
    </div>
  );
}
