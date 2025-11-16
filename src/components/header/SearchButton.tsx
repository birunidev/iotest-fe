"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useOnClickOutside } from "usehooks-ts";
import { Search, X } from "lucide-react";

function useHeaderHeight() {
  const [headerHeight, setHeaderHeight] = useState(73);

  useEffect(() => {
    const updateHeaderHeight = () => {
      const header = document.querySelector("header");
      if (header) {
        setHeaderHeight(header.offsetHeight);
      }
    };

    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);
    return () => window.removeEventListener("resize", updateHeaderHeight);
  }, []);

  return headerHeight;
}

interface SearchButtonProps {
  size?: number;
  className?: string;
}

export default function SearchButton({
  size = 20,
  className = "",
}: SearchButtonProps) {
  const t = useTranslations();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const headerHeight = useHeaderHeight();

  useOnClickOutside(containerRef as React.RefObject<HTMLElement>, () => {
    if (isOpen) {
      setIsOpen(false);
    }
  });

  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);

      const updatePosition = () => {
        if (!dropdownRef.current) return;
        const isMobile = window.innerWidth < 640;
        if (isMobile) {
          dropdownRef.current.style.top = `${headerHeight + 80}px`;
        } else {
          dropdownRef.current.style.top = "";
        }
      };

      updatePosition();
      window.addEventListener("resize", updatePosition);
      return () => window.removeEventListener("resize", updatePosition);
    }
  }, [isOpen, headerHeight]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push({
        pathname: "/search",
        query: { q: searchQuery.trim() },
      });
      setIsOpen(false);
      setSearchQuery("");
    }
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
        <>
          <div
            ref={dropdownRef}
            className="fixed inset-x-4 sm:top-auto sm:absolute sm:inset-x-auto sm:top-full sm:end-0 sm:mt-4 bg-white rounded-lg shadow-2xl z-50 sm:mx-0 sm:w-auto sm:min-w-[400px] sm:max-w-[600px] overflow-hidden"
          >
            <form
              onSubmit={handleSubmit}
              className="flex items-center p-3 sm:p-4 gap-2 sm:gap-3"
            >
              <Search
                size={18}
                className="text-gray-400 flex-shrink-0 sm:w-5 sm:h-5"
              />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("search.placeholder")}
                className="flex-1 min-w-0 bg-transparent text-[#4B2615] placeholder-gray-400 border-none outline-none text-sm sm:text-base"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-shrink-0 hover:opacity-80 transition-opacity p-1 sm:p-0"
                aria-label="Close search"
              >
                <X size={18} className="text-gray-400 sm:w-5 sm:h-5" />
              </button>
              <button
                type="submit"
                className="flex-shrink-0 hover:opacity-80 transition-opacity text-white bg-[#4B2615] px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base whitespace-nowrap"
              >
                <span className="hidden sm:inline">{t("common.search")}</span>
                <Search size={18} className="sm:hidden" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
