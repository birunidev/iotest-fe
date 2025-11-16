import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { NextIntlClientProvider } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [messages, setMessages] = useState(pageProps.messages || {});
  const [locale, setLocale] = useState(
    pageProps.locale || router.locale || "en"
  );

  useEffect(() => {
    if (router.locale && router.locale !== locale) {
      setLocale(router.locale);
      import(`../../messages/${router.locale}.json`)
        .then((msgs) => {
          setMessages(msgs.default);
        })
        .catch(() => {
          import(`../../messages/en.json`).then((msgs) => {
            setMessages(msgs.default);
          });
        });
    }
  }, [router.locale, locale]);

  // Update HTML dir attribute when locale changes
  useEffect(() => {
    const currentLocale = router.locale || locale || pageProps.locale || "en";
    const dir = currentLocale === "ar" ? "rtl" : "ltr";
    const lang = currentLocale;

    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("dir", dir);
      document.documentElement.setAttribute("lang", lang);
    }
  }, [router.locale, locale, pageProps.locale]);

  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
      <Component {...pageProps} />
    </NextIntlClientProvider>
  );
}
