"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Search, X } from "lucide-react";

interface SearchButtonProps {
  size?: number;
  className?: string;
}

export default function SearchButton({
  size = 20,
  className = "",
}: SearchButtonProps) {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      // Focus the input when opened
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search logic here
    console.log("Search query:", searchQuery);
    // setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`hover:opacity-80 transition-opacity ${className}`}
        aria-label={t("common.search")}
        aria-expanded={isOpen}
      >
        <Search size={size} />
      </button>

      {isOpen && (
        <div className="absolute top-full end-0 mt-4 bg-white rounded-lg shadow-2xl z-50 w-[90vw] sm:min-w-[400px] sm:max-w-[600px] overflow-hidden">
          <form onSubmit={handleSubmit} className="flex items-center p-4">
            <Search size={20} className="text-gray-400 me-3 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("search.placeholder")}
              className="flex-1 bg-transparent text-[#4B2615] placeholder-gray-400 border-none outline-none text-base"
            />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="ms-3 hover:opacity-80 transition-opacity flex-shrink-0"
              aria-label="Close search"
            >
              <X size={20} className="text-gray-400" />
            </button>
            <button
              type="submit"
              className="ms-3 hover:opacity-80 transition-opacity flex-shrink-0 text-white bg-[#4B2615] px-4 py-2 rounded-lg"
            >
              {t("common.search")}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
