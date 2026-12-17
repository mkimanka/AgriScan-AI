import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { toBulletList } from "../services/scanService";

const TAB_KEYS = [
  "symptoms",
  "organic_remedy",
  "chemical_treatment",
  "prevention",
];

export default function DiagnosisResultCard({
  result,
  onScanAnother,
  onOpenFullReport,
}) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState("symptoms");

  if (!result) return null;

  const copy = t.scan;
  const info = result.details?.[lang] || result.details?.en || {};
  const isHealthy =
    result.outcome === "healthy" ||
    result.disease_code?.toLowerCase().includes("healthy");

  const confidenceNum = Number(result.confidence) || 0;
  const bullets = toBulletList(info[activeTab]);

  return (
    <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 sm:p-7 shadow-[0_1px_3px_rgba(16,32,20,0.04)] animate-[fadeSlideUp_0.25s_ease-out]">
      {/* Diagnosis Header */}
      <div>
        <p className="text-[12px] font-semibold text-[#667168]">
          {copy.resultTitle}
        </p>
        <p className="mt-0.5 text-[14px] font-medium text-[#465149]">
          {info.crop}
        </p>
        <h2 className="mt-0.5 text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#141C17] leading-tight">
          {info.disease_name}
        </h2>
      </div>

      {/* Confidence Meter */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[13px] font-medium text-[#5F6861]">
            {copy.confidenceLabel}
          </span>
          <span className="text-[14px] font-bold text-[#18201B]">
            {confidenceNum.toFixed(1)}%
          </span>
        </div>
        <div className="mt-2 h-[7px] w-full rounded-full bg-[#E5E9E0] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isHealthy ? "bg-[#22673A]" : "bg-[#8E6313]"
            }`}
            style={{ width: `${Math.min(100, Math.max(0, confidenceNum))}%` }}
          />
        </div>
      </div>

      {/* 4 Rounded Tab Buttons */}
      <div role="tablist" className="mt-5 flex flex-wrap gap-2">
        {TAB_KEYS.map((tabKey) => (
          <button
            key={tabKey}
            type="button"
            role="tab"
            aria-selected={activeTab === tabKey}
            onClick={() => setActiveTab(tabKey)}
            className={`px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors cursor-pointer ${
              activeTab === tabKey
                ? "bg-[#22673A] text-white shadow-[0_1px_2px_rgba(18,67,36,0.16)]"
                : "bg-[#F1F3ED] hover:bg-[#E7EBE2] text-[#2F3A32]"
            }`}
          >
            {copy.tabs[tabKey]}
          </button>
        ))}
      </div>

      {/* Bulleted Guidance List */}
      <ul className="mt-5 space-y-3 min-h-[76px]">
        {bullets.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#22673A]"
            />
            <span className="text-[14px] leading-[1.58] text-[#2B362E]">
              {point}
            </span>
          </li>
        ))}
      </ul>

      {/* Guidance Disclaimer Banner */}
      <div className="mt-5 rounded-[12px] bg-[#FBEED2] px-4 py-3.5 text-[12.5px] leading-[1.55] text-[#4C3B1A]">
        {copy.guidanceDisclaimer}
      </div>

      {/* Bottom Action */}
      <div className="mt-4 space-y-2.5">
        <button
          type="button"
          onClick={onScanAnother}
          className="w-full h-[44px] rounded-[10px] bg-white hover:bg-[#F7F9F5] active:bg-[#EFF2EC] border border-[#DCE1D6] text-[13.5px] font-semibold text-[#18201B] transition-colors cursor-pointer"
        >
          {copy.scanAnother}
        </button>

        {onOpenFullReport && (
          <button
            type="button"
            onClick={onOpenFullReport}
            className="w-full py-1.5 text-center text-[13px] font-semibold text-[#22673A] hover:text-[#164A28] cursor-pointer"
          >
            {copy.openFullReport} →
          </button>
        )}
      </div>
    </section>
  );
}
