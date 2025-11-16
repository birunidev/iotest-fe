import { strapi } from "@strapi/client";

const strapiClient = strapi({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:1337/api",
});

export default strapiClient;
