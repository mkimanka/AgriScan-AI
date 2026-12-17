import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { AgriScanLogo } from "./AgriScanLogo";
import LanguageToggle from "./LanguageToggle";

export default function AuthLayout({ children }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F6F7F2]">
      {/* Left Brand Panel */}
      <aside className="relative overflow-hidden bg-[#124324] text-white lg:w-[46.5%] lg:min-h-screen flex flex-col justify-between px-7 py-8 sm:px-10 sm:py-9 lg:px-11 lg:py-10">
        {/* Decorative top-right watermark icon */}
        <div
          className="pointer-events-none select-none absolute -top-24 -right-24 w-[300px] h-[300px] opacity-[0.22]"
          aria-hidden="true"
        >
          <AgriScanLogo
            className="w-full h-full"
            bracketColor="#8CC650"
            leafColor="#8CC650"
            showVein={false}
            strokeWidth={1.7}
          />
        </div>

        {/* Top-left Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <AgriScanLogo className="w-[26px] h-[26px]" />
          <span className="text-[15px] font-bold tracking-[-0.01em] text-white">
            {t.brand}
          </span>
        </div>

        {/* Bottom-left Hero Content */}
        <div className="relative z-10 mt-12 lg:mt-0 lg:mb-6 max-w-[355px]">
          <h1 className="text-[28px] sm:text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-white">
            {t.authBrand.headline}
          </h1>

          <ul className="mt-6 space-y-3.5">
            {t.authBrand.bullets.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#8CC650]"
                  aria-hidden="true"
                />
                <span className="text-[14px] leading-[1.5] text-[#DCE8DF]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="flex-1 flex flex-col bg-[#F6F7F2] min-h-screen">
        {/* Top-right Language Switcher */}
        <div className="flex justify-end px-6 pt-5 sm:px-8 sm:pt-6">
          <LanguageToggle />
        </div>

        {/* Centered Form Slot */}
        <div className="flex-1 flex items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-[380px] animate-[fadeSlideUp_0.25s_ease-out]">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
