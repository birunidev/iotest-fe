"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function EmailSubscription() {
  const t = useTranslations();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email subscription logic here
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex bg-white rounded-lg py-2 px-4 overflow-hidden"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("common.email")}
        required
        className="flex-1 px-4 py-2 bg-white text-[#4B2615] placeholder-gray-400 border-none outline-none min-w-[250px]"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-[#4B2615] text-white hover:bg-[#5a2f1c] transition-colors whitespace-nowrap rounded-lg"
      >
        {t("common.subscribe")}
      </button>
    </form>
  );
}
