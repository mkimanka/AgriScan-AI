import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full bg-white p-1 border border-[#E2E5DC] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-[#22673A] text-white shadow-[0_1px_2px_rgba(18,67,36,0.16)]"
            : "text-[#4C574F] hover:text-[#18201B]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("si")}
        aria-pressed={lang === "si"}
        className={`px-3.5 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
          lang === "si"
            ? "bg-[#22673A] text-white font-semibold shadow-[0_1px_2px_rgba(18,67,36,0.16)]"
            : "text-[#4C574F] hover:text-[#18201B]"
        }`}
      >
        සිං
      </button>
    </div>
  );
}
