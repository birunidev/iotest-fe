"use client";

import { useTranslations } from "next-intl";

export default function Copyright() {
  const t = useTranslations();
  return <p className="text-white text-sm md:text-base">{t("footer.copyright")}</p>;
}
