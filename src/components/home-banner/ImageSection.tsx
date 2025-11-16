import { getImageUrl } from "@/utils/image";
import Image from "next/image";

interface ImageSectionProps {
  imageUrl: string;
}

export default function ImageSection({ imageUrl }: ImageSectionProps) {
  return (
    <div className="relative w-full md:w-[374px] md:h-[374px] h-[300px] overflow-hidden bg-[#643F2E]">
      <Image
        src={getImageUrl(imageUrl)}
        width={374}
        height={374}
        alt="banner image"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
