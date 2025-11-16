import {
  IconBrandTwitter,
  IconBrandFacebook,
  IconBrandGoogle,
} from "@tabler/icons-react";

interface SocialIconsProps {
  twitter?: string;
  facebook?: string;
  google?: string;
}

export default function SocialIcons({
  twitter,
  facebook,
  google,
}: SocialIconsProps) {
  return (
    <div className="flex items-center gap-4">
      {twitter && (
        <a
          href={twitter}
          aria-label="Twitter"
          className="text-white hover:text-gray-300 transition-colors"
        >
          <IconBrandTwitter className="w-6 h-6" />
        </a>
      )}
      {facebook && (
        <a
          href={facebook}
          aria-label="Facebook"
          className="text-white hover:text-gray-300 transition-colors"
        >
          <IconBrandFacebook className="w-6 h-6" />
        </a>
      )}
      {google && (
        <a
          href={google}
          aria-label="Google+"
          className="text-white hover:text-gray-300 transition-colors"
        >
          <IconBrandGoogle className="w-6 h-6" />
        </a>
      )}
    </div>
  );
}
