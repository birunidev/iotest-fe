import { TeamMember } from "./types";

export function getTeamMembers(t: (key: string) => string): TeamMember[] {
  return [
    {
      id: 1,
      name: t("team.name"),
      position: t("team.position"),
      image: "/home-banner/home-banner-image.jpg",
      whatsapp: "#",
      phone: "#",
      email: "#",
    },
    {
      id: 2,
      name: t("team.name"),
      position: t("team.position"),
      image: "/home-banner/home-banner-image.jpg",
      whatsapp: "#",
      phone: "#",
      email: "#",
    },
    {
      id: 3,
      name: t("team.name"),
      position: t("team.position"),
      image: "/home-banner/home-banner-image.jpg",
      whatsapp: "#",
      phone: "#",
      email: "#",
    },
    {
      id: 4,
      name: t("team.name"),
      position: t("team.position"),
      image: "/home-banner/home-banner-image.jpg",
      whatsapp: "#",
      phone: "#",
      email: "#",
    },
    {
      id: 5,
      name: t("team.name"),
      position: t("team.position"),
      image: "/home-banner/home-banner-image.jpg",
      whatsapp: "#",
      phone: "#",
      email: "#",
    },
    {
      id: 6,
      name: t("team.name"),
      position: t("team.position"),
      image: "/home-banner/home-banner-image.jpg",
      whatsapp: "#",
      phone: "#",
      email: "#",
    },
  ];
}

// Default for backward compatibility
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Name Here",
    position: "POSITION HERE",
    image: "/home-banner/home-banner-image.jpg",
    whatsapp: "#",
    phone: "#",
    email: "#",
  },
  {
    id: 2,
    name: "Name Here",
    position: "POSITION HERE",
    image: "/home-banner/home-banner-image.jpg",
    whatsapp: "#",
    phone: "#",
    email: "#",
  },
  {
    id: 3,
    name: "Name Here",
    position: "POSITION HERE",
    image: "/home-banner/home-banner-image.jpg",
    whatsapp: "#",
    phone: "#",
    email: "#",
  },
  {
    id: 4,
    name: "Name Here",
    position: "POSITION HERE",
    image: "/home-banner/home-banner-image.jpg",
    whatsapp: "#",
    phone: "#",
    email: "#",
  },
  {
    id: 5,
    name: "Name Here",
    position: "POSITION HERE",
    image: "/home-banner/home-banner-image.jpg",
    whatsapp: "#",
    phone: "#",
    email: "#",
  },
  {
    id: 6,
    name: "Name Here",
    position: "POSITION HERE",
    image: "/home-banner/home-banner-image.jpg",
    whatsapp: "#",
    phone: "#",
    email: "#",
  },
];

// These are now handled via translations
export const TEAM_SECTION_TITLE = "Our Team";
export const TEAM_SECTION_DESCRIPTION =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s";
