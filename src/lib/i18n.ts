import { GetStaticPropsContext, GetServerSidePropsContext } from "next";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export async function getMessages(locale: string = "en") {
  try {
    return (await import(`../../messages/${locale}.json`)).default;
  } catch {
    return (await import(`../../messages/en.json`)).default;
  }
}

export function getLocale(
  context: GetStaticPropsContext | GetServerSidePropsContext
): Locale {
  const locale = context.locale || context.defaultLocale || "en";
  return (locales.includes(locale as Locale) ? locale : "en") as Locale;
}
