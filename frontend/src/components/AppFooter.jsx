import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function AppFooter() {
  const { t } = useLanguage();

  return (
    <footer className="w-full border-t border-[#E5E9DF] bg-white/60 mt-auto">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#667168]">
        <p className="font-medium text-[#4C574F]">
          {t.brand} · {t.footer.tagline}
        </p>
        <p>{t.footer.advisory}</p>
      </div>
    </footer>
  );
}
