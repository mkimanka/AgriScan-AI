import React, { useState } from "react";
import AppFooter from "../components/AppFooter";
import FarmerNavbar from "../components/FarmerNavbar";
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  CameraIcon,
  CheckCircleIcon,
  ClockIcon,
  FlaskIcon,
  LeafIcon,
  PrinterIcon,
  ShieldCheckIcon,
  TrashIcon,
} from "../components/Icons";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import { toBulletList } from "../services/scanService";

function GuidanceBullets({ items }) {
  const bullets = toBulletList(items);
  return (
    <ul className="space-y-2.5">
      {bullets.map((point) => (
        <li key={point} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#22673A]"
          />
          <span className="text-[14px] leading-[1.62] text-[#2D3830]">
            {point}
          </span>
        </li>
      ))}
    </ul>
  );
}

function LeafEmblem({ size = "lg" }) {
  const boxClass =
    size === "sm"
      ? "w-11 h-11 rounded-[10px]"
      : "w-[74px] h-[74px] rounded-[16px]";
  const iconClass = size === "sm" ? "w-4 h-4" : "w-7 h-7";

  return (
    <div
      aria-hidden="true"
      className={`${boxClass} bg-[#144726] flex items-center justify-center shrink-0`}
    >
      <svg viewBox="0 0 24 24" fill="none" className={iconClass}>
        <path
          d="M7.6 7.4C11.6 6.5 15.8 8.7 16.8 12.8C17.3 14.8 16.4 16.5 14.7 17.1C12.7 17.7 10 16.7 8.4 14.5C6.8 12.3 6.8 9.3 7.6 7.4Z"
          fill="#9CD45E"
        />
        <path
          d="M9.5 9.6L14.8 15.1"
          stroke="#144726"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function formatScanTimestamp(isoString, lang) {
  try {
    const date = new Date(isoString);
    const day = date.getDate();
    const month = date.toLocaleString(lang === "si" ? "si-LK" : "en-GB", {
      month: "short",
    });
    const hours = String(date.getHours()).padStart(2, "0");
    const mins = String(date.getMinutes()).padStart(2, "0");
    return `${day} ${month}, ${hours}:${mins}`;
  } catch {
    return "";
  }
}

function getOutcome(item) {
  if (!item) return "unknown";
  if (item.outcome) return item.outcome;
  if (item.status === "low_confidence") return "unclear";
  if (item.disease_code?.toLowerCase().includes("healthy")) return "healthy";
  return "diseased";
}

export default function ScanAdvicePage({
  scan,
  history = [],
  onNavigate,
  onDeleteItem,
}) {
  const { lang, t } = useLanguage();
  const { showToast } = useToast();
  const [checkedItems, setCheckedItems] = useState({});

  const copy = t.advice;
  const historyCopy = t.history;
  const scanCopy = t.scan;

  const outcome = getOutcome(scan);
  const isHealthy = outcome === "healthy";
  const isUnclear = outcome === "unclear";
  const detail = scan ? scan.details?.[lang] || scan.details?.en || {} : null;

  const otherScans = history
    .filter((item) => item.id !== scan?.id && getOutcome(item) !== "unclear")
    .slice(0, 3);

  const toggleChecklist = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [`${scan?.id}-${index}`]: !prev[`${scan?.id}-${index}`],
    }));
  };

  const handleDelete = () => {
    if (!scan) return;
    onDeleteItem?.(scan.id);
    showToast(historyCopy.deletedToast, "info");
    onNavigate("/history");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F0] text-[#18201B]">
      <div className="print:hidden">
        <FarmerNavbar
          activeRoute="/history"
          onNavigate={onNavigate}
          historyCount={history.length}
        />
      </div>

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-14">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={() => onNavigate("/history")}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white hover:bg-[#EFF3EB] border border-[#E1E5DC] text-[13px] font-semibold text-[#1D2520] transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="w-4 h-4 text-[#22673A]" />
            <span>{copy.backToHistory}</span>
          </button>

          {scan && (
            <div className="flex flex-wrap items-center gap-2.5">
              {!isUnclear && (
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#EFF3EB] border border-[#E1E5DC] text-[13px] font-semibold text-[#1D2520] transition-colors cursor-pointer"
                >
                  <PrinterIcon className="w-4 h-4 text-[#4C574F]" />
                  <span>{copy.printAdvice}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate("/scan")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#22673A] hover:bg-[#1B552F] text-white text-[13px] font-semibold transition-colors cursor-pointer shadow-[0_1px_2px_rgba(18,67,36,0.16)]"
              >
                <CameraIcon className="w-4 h-4" />
                <span>{copy.scanAnother}</span>
              </button>

              <button
                type="button"
                onClick={handleDelete}
                aria-label={copy.deleteScan}
                title={copy.deleteScan}
                className="w-9 h-9 rounded-full bg-white hover:bg-[#FDF1EE] border border-[#E1E5DC] hover:border-[#E7B8AF] text-[#667168] hover:text-[#A33D2E] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Not Found State */}
        {!scan ? (
          <div className="mt-8 bg-white rounded-[20px] border border-[#E6E9E1] px-6 py-16 text-center shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
            <h1 className="text-[20px] font-bold text-[#18201B]">
              {copy.notFoundTitle}
            </h1>
            <p className="mt-2 text-[14px] text-[#5F6861] max-w-[420px] mx-auto">
              {copy.notFoundSubtitle}
            </p>
            <button
              type="button"
              onClick={() => onNavigate("/history")}
              className="mt-6 px-5 py-2.5 rounded-[10px] bg-[#22673A] hover:bg-[#1B552F] text-white text-[14px] font-semibold transition-colors cursor-pointer"
            >
              {copy.backToHistory}
            </button>
          </div>
        ) : isUnclear ? (
          /* Dedicated Unclear Photo Page */
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-[fadeSlideUp_0.25s_ease-out]">
            <section className="lg:col-span-7 bg-white rounded-[20px] border border-[#EED9AE] p-6 sm:p-8 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBEED2] px-3.5 py-1 text-[12.5px] font-semibold text-[#7A561E]">
                <AlertCircleIcon className="w-4 h-4" />
                <span>{copy.statusUnclear}</span>
              </span>

              <h1 className="mt-4 text-[26px] sm:text-[30px] font-bold text-[#18201B] leading-tight">
                {historyCopy.unclearHeading}
              </h1>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#566259]">
                {historyCopy.unclearHint}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-[13px] text-[#5F6861]">
                <span className="inline-flex items-center gap-1.5">
                  <ClockIcon className="w-4 h-4" />
                  <span>
                    {copy.scannedOn} {formatScanTimestamp(scan.createdAt, lang)}
                  </span>
                </span>
                <span>·</span>
                <span>
                  {copy.modelConfidence}:{" "}
                  <strong className="text-[#7A561E]">
                    {Number(scan.confidence).toFixed(1)}%
                  </strong>
                </span>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate("/scan")}
                  className="px-6 h-[44px] rounded-[10px] bg-[#22673A] hover:bg-[#1B552F] text-white text-[14px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 shadow-[0_1px_2px_rgba(18,67,36,0.16)]"
                >
                  <CameraIcon className="w-4 h-4" />
                  <span>{historyCopy.retakePhoto}</span>
                </button>
              </div>
            </section>

            <section className="lg:col-span-5 bg-white rounded-[20px] border border-[#E6E9E1] p-6 sm:p-7 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
              <h2 className="text-[16px] font-bold text-[#18201B] mb-4">
                {scanCopy.tipsTitle}
              </h2>
              <ul className="space-y-3.5">
                {scanCopy.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#22673A]"
                    />
                    <span className="text-[14px] leading-relaxed text-[#4C574F]">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : (
          /* Full Diagnosis & Treatment Advice View */
          <div className="mt-6 space-y-6 animate-[fadeSlideUp_0.25s_ease-out]">
            {/* Hero Diagnosis Banner */}
            <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 sm:p-7 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                  {scan.thumbnail ? (
                    <img
                      src={scan.thumbnail}
                      alt={`${detail.crop} · ${detail.disease_name}`}
                      className="w-[74px] h-[74px] rounded-[16px] object-cover border border-[#E2E6DD] shrink-0 bg-[#F4F6F0]"
                    />
                  ) : (
                    <LeafEmblem size="lg" />
                  )}

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[12px] font-semibold ${
                          isHealthy
                            ? "bg-[#E6F2E9] text-[#1A5630]"
                            : "bg-[#FBEED2] text-[#7A561E]"
                        }`}
                      >
                        <CheckCircleIcon className="w-3.5 h-3.5" />
                        <span>
                          {isHealthy
                            ? copy.statusHealthy
                            : copy.statusDiseased}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] text-[#667168]">
                        <ClockIcon className="w-3.5 h-3.5" />
                        <span>
                          {copy.scannedOn}{" "}
                          {formatScanTimestamp(scan.createdAt, lang)}
                        </span>
                      </span>
                    </div>

                    <h1 className="mt-2 text-[24px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#144726] leading-tight">
                      {detail.crop} · {detail.disease_name}
                    </h1>
                  </div>
                </div>

                {/* Confidence Box */}
                <div className="bg-[#F6F8F3] rounded-[14px] border border-[#E5E9DF] px-5 py-4 min-w-[210px] shrink-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[12px] font-medium text-[#5F6861]">
                      {copy.modelConfidence}
                    </span>
                    <span className="text-[22px] font-bold text-[#144726]">
                      {Number(scan.confidence).toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-[#E3E9DC] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isHealthy ? "bg-[#22673A]" : "bg-[#8E6313]"
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, Number(scan.confidence) || 0)
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 12-Column Advice Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Main Left Column (8 cols) */}
              <div className="lg:col-span-8 space-y-5">
                {/* Symptoms Card */}
                <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-[10px] bg-[#EAF2E6] text-[#1D5A32] inline-flex items-center justify-center shrink-0">
                      <CheckCircleIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="text-[16px] font-bold text-[#18201B]">
                        {copy.symptomsTitle}
                      </h2>
                      <p className="text-[12.5px] text-[#667168]">
                        {copy.symptomsSubtitle}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <GuidanceBullets items={detail.symptoms} />
                  </div>
                </section>

                {/* Treatment Options: Organic vs Chemical Side-by-Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Organic Remedy */}
                  <section className="bg-white rounded-[20px] border border-[#D4E4D6] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)] flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-[10px] bg-[#E6F2E9] text-[#1D5A32] inline-flex items-center justify-center shrink-0">
                          <LeafIcon className="w-4 h-4" />
                        </span>
                        <h2 className="text-[16px] font-bold text-[#18201B]">
                          {copy.organicTitle}
                        </h2>
                      </div>
                      <span className="rounded-full bg-[#E6F2E9] text-[#1A5630] px-2.5 py-0.5 text-[11px] font-semibold">
                        {copy.organicBadge}
                      </span>
                    </div>

                    <div className="mt-4 flex-1">
                      <GuidanceBullets items={detail.organic_remedy} />
                    </div>
                  </section>

                  {/* Chemical Treatment */}
                  <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)] flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-[10px] bg-[#FBEED2] text-[#7A561E] inline-flex items-center justify-center shrink-0">
                          <FlaskIcon className="w-4 h-4" />
                        </span>
                        <h2 className="text-[16px] font-bold text-[#18201B]">
                          {copy.chemicalTitle}
                        </h2>
                      </div>
                      <span className="rounded-full bg-[#FBEED2] text-[#7A561E] px-2.5 py-0.5 text-[11px] font-semibold">
                        {copy.chemicalBadge}
                      </span>
                    </div>

                    <div className="mt-4 flex-1">
                      <GuidanceBullets items={detail.chemical_treatment} />
                    </div>

                    {!isHealthy && (
                      <div className="mt-4 rounded-[12px] bg-[#FBEED2] px-3.5 py-3 text-[12.5px] leading-relaxed text-[#4C3B1A]">
                        {scanCopy.guidanceDisclaimer}
                      </div>
                    )}
                  </section>
                </div>

                {/* Prevention & Interactive Field Checklist */}
                <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-[10px] bg-[#EAF2E6] text-[#1D5A32] inline-flex items-center justify-center shrink-0">
                      <ShieldCheckIcon className="w-4 h-4" />
                    </span>
                    <h2 className="text-[16px] font-bold text-[#18201B]">
                      {copy.preventionTitle}
                    </h2>
                  </div>

                  <div className="mt-4">
                    <GuidanceBullets items={detail.prevention} />
                  </div>

                  <div className="mt-5 pt-5 border-t border-[#ECEFE7]">
                    <h3 className="text-[13.5px] font-bold text-[#18201B] mb-3">
                      {copy.checklistTitle}
                    </h3>
                    <ul className="space-y-2.5">
                      {(isHealthy
                        ? copy.checklistHealthy
                        : copy.checklistDiseased
                      ).map((item, idx) => {
                        const checked = Boolean(
                          checkedItems[`${scan.id}-${idx}`]
                        );
                        return (
                          <li key={item}>
                            <label className="flex items-start gap-3 cursor-pointer group">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleChecklist(idx)}
                                className="mt-1 h-4 w-4 rounded border-[#C5CEC0] accent-[#22673A] cursor-pointer"
                              />
                              <span
                                className={`text-[13.5px] leading-relaxed transition-colors ${
                                  checked
                                    ? "line-through text-[#88938A]"
                                    : "text-[#3D4940] group-hover:text-[#18201B]"
                                }`}
                              >
                                {item}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </section>
              </div>

              {/* Right Sidebar (4 cols) */}
              <aside className="lg:col-span-4 space-y-5">
                {/* Branded Action Summary Card */}
                <section className="bg-[#124324] text-white rounded-[20px] p-6 shadow-[0_4px_16px_rgba(18,67,36,0.16)]">
                  <h2 className="text-[16.5px] font-bold text-white">
                    {copy.actionCardTitle}
                  </h2>

                  <ul className="mt-4 space-y-3">
                    {(isHealthy
                      ? copy.actionHealthySteps
                      : copy.actionDiseasedSteps
                    ).map((step) => (
                      <li key={step} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#8CC650]"
                        />
                        <span className="text-[13.5px] leading-relaxed text-[#DCE8DF]">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onNavigate("/scan")}
                    className="mt-6 w-full h-[42px] rounded-[10px] bg-white hover:bg-[#EFF5EC] text-[#124324] text-[13.5px] font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 print:hidden"
                  >
                    <CameraIcon className="w-4 h-4" />
                    <span>{copy.scanAnother}</span>
                  </button>
                </section>

                {/* Other Recent Scans Quick Switcher */}
                {otherScans.length > 0 && (
                  <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)] print:hidden">
                    <h2 className="text-[15px] font-bold text-[#18201B] mb-3.5">
                      {copy.otherScansTitle}
                    </h2>

                    <div className="space-y-2.5">
                      {otherScans.map((item) => {
                        const itemDetail =
                          item.details?.[lang] || item.details?.en || {};
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onNavigate(`/advice/${item.id}`)}
                            className="w-full flex items-center gap-3 p-2.5 rounded-[12px] bg-[#F7F9F5] hover:bg-[#EFF3EB] border border-[#EAEFE6] text-left transition-colors cursor-pointer"
                          >
                            {item.thumbnail ? (
                              <img
                                src={item.thumbnail}
                                alt={itemDetail.disease_name}
                                className="w-11 h-11 rounded-[10px] object-cover border border-[#E2E6DD] shrink-0"
                              />
                            ) : (
                              <LeafEmblem size="sm" />
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="text-[13.5px] font-semibold text-[#18201B] truncate">
                                {itemDetail.crop} · {itemDetail.disease_name}
                              </p>
                              <p className="text-[11.5px] text-[#667168]">
                                {formatScanTimestamp(item.createdAt, lang)} ·{" "}
                                {Number(item.confidence).toFixed(1)}%
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Agricultural Advisory Notice */}
                <section className="bg-[#FDF8EC] rounded-[20px] border border-[#EEDDB7] p-5">
                  <h2 className="text-[13.5px] font-bold text-[#6E4F1D]">
                    {copy.advisoryTitle}
                  </h2>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#7A5B26]">
                    {copy.advisoryBody}
                  </p>
                </section>
              </aside>
            </div>
          </div>
        )}
      </main>

      <div className="print:hidden">
        <AppFooter />
      </div>
    </div>
  );
}
