"use client";

import { useTranslations } from "next-intl";
import EmailSubscription from "./EmailSubscription";
import SocialIcons from "./SocialIcons";
import FooterNavigation from "./FooterNavigation";
import Copyright from "./Copyright";

export default function Footer() {
  const t = useTranslations();
  return (
    <footer
      className="py-8 md:py-12 px-4 md:px-8 lg:px-12"
      style={{ backgroundColor: "#4B2615" }}
    >
      <div className="container mx-auto max-w-7xl">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-6 mb-8">
          {/* Email Subscription */}
          <EmailSubscription />

          {/* Contacts and Social Icons */}
          <div className="flex items-center gap-6">
            <h3 className="text-white text-lg md:text-xl font-medium">
              {t("common.contacts")}
            </h3>
            <SocialIcons
              twitter="https://twitter.com"
              facebook="https://facebook.com"
              google="https://plus.google.com"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-400 mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Navigation Links */}
          <FooterNavigation />

          {/* Copyright */}
          <Copyright />
        </div>
      </div>
    </footer>
  );
}
