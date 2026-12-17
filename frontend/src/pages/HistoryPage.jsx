import React, { useMemo, useState } from "react";
import AppFooter from "../components/AppFooter";
import FarmerNavbar from "../components/FarmerNavbar";
import { CameraIcon, SearchIcon, TrashIcon } from "../components/Icons";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";

function LeafBadgeIcon() {
  return (
    <div
      aria-hidden="true"
      className="w-[52px] h-[52px] rounded-[12px] bg-[#144726] flex items-center justify-center shrink-0"
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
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
  if (item.outcome) return item.outcome;
  if (item.status === "low_confidence") return "unclear";
  if (item.disease_code?.toLowerCase().includes("healthy")) return "healthy";
  return "diseased";
}

export default function HistoryPage({
  onNavigate,
  history = [],
  onDeleteItem,
  onClearAll,
}) {
  const { lang, t } = useLanguage();
  const { showToast } = useToast();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const copy = t.history;

  const counts = useMemo(() => {
    const summary = { total: history.length, diseased: 0, healthy: 0, unclear: 0 };
    for (const item of history) {
      const outcome = getOutcome(item);
      if (summary[outcome] !== undefined) summary[outcome] += 1;
    }
    return summary;
  }, [history]);

  const filteredHistory = useMemo(() => {
    const q = query.trim().toLowerCase();
    return history.filter((item) => {
      const outcome = getOutcome(item);
      if (filter !== "all" && outcome !== filter) return false;
      if (!q) return true;

      const en = item.details?.en || {};
      const si = item.details?.si || {};
      return (
        en.crop?.toLowerCase().includes(q) ||
        en.disease_name?.toLowerCase().includes(q) ||
        si.crop?.toLowerCase().includes(q) ||
        si.disease_name?.toLowerCase().includes(q)
      );
    });
  }, [history, query, filter]);

  const handleDelete = (e, id) => {
    e.stopPropagation();
    onDeleteItem?.(id);
    showToast(copy.deletedToast, "info");
  };

  const handleClear = () => {
    onClearAll?.();
    showToast(copy.clearedToast, "info");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F0] text-[#18201B]">
      <FarmerNavbar
        activeRoute="/history"
        onNavigate={onNavigate}
        historyCount={history.length}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-7 pb-12">
        {/* Page Heading + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 animate-[fadeSlideUp_0.25s_ease-out]">
          <div>
            <h1 className="text-[28px] sm:text-[34px] lg:text-[36px] font-bold leading-[1.15] tracking-[-0.025em] text-[#144726]">
              {copy.title}
            </h1>
            <p className="mt-1.5 text-[14.5px] text-[#5F6861]">
              {copy.subtitle}
            </p>
          </div>

          {history.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              {/* Search Box */}
              <div className="relative w-full sm:w-[260px]">
                <SearchIcon className="w-4 h-4 text-[#7A857C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full h-[38px] rounded-full bg-white pl-9 pr-4 text-[13px] text-[#18201B] placeholder:text-[#98A29A] border border-[#DCE0D7] focus:border-[#22673A] focus:ring-2 focus:ring-[#22673A]/15 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={handleClear}
                className="h-[38px] px-4 rounded-full bg-white hover:bg-[#FDF1EE] border border-[#E0E4DB] hover:border-[#E7B8AF] text-[12.5px] font-semibold text-[#5A655D] hover:text-[#A33D2E] transition-colors cursor-pointer"
              >
                {copy.clearAll}
              </button>
            </div>
          )}
        </div>

        {/* Filter Pills */}
        {history.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {["all", "diseased", "healthy", "unclear"].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  filter === key
                    ? "bg-[#22673A] text-white"
                    : "bg-white border border-[#E2E6DC] text-[#4C574F] hover:text-[#18201B] hover:border-[#CCD4C4]"
                }`}
              >
                {copy.filters[key]}
              </button>
            ))}
          </div>
        )}

        {/* Empty State */}
        {history.length === 0 ? (
          <div className="mt-7 bg-white rounded-[20px] border border-[#E6E9E1] px-6 py-16 text-center shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
            <h2 className="text-[17px] font-bold text-[#18201B]">
              {copy.emptyTitle}
            </h2>
            <p className="mt-2 text-[14px] text-[#5F6861] max-w-[440px] mx-auto">
              {copy.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => onNavigate("/scan")}
              className="mt-6 px-6 py-2.5 rounded-[10px] bg-[#22673A] hover:bg-[#1B552F] text-white text-[14px] font-semibold transition-colors cursor-pointer"
            >
              {copy.goToScan}
            </button>
          </div>
        ) : (
          /* Full-Width 12-Column History Layout */
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column (8 cols): Exact Scan List Rows */}
            <section
              aria-label={copy.title}
              className="lg:col-span-8 space-y-3"
            >
              {filteredHistory.length === 0 ? (
                <div className="bg-white rounded-[20px] border border-[#E6E9E1] px-6 py-12 text-center text-[14px] text-[#5F6861]">
                  {copy.noMatches}
                </div>
              ) : (
                filteredHistory.map((item) => {
                  const outcome = getOutcome(item);
                  const isUnclear = outcome === "unclear";
                  const detail = item.details?.[lang] || item.details?.en || {};
                  const titleText = isUnclear
                    ? copy.unclearPhoto
                    : `${detail.crop} · ${detail.disease_name}`;
                  const metaText = `${formatScanTimestamp(
                    item.createdAt,
                    lang
                  )} · ${Number(item.confidence).toFixed(1)}%`;

                  return (
                    <article
                      key={item.id}
                      onClick={() => onNavigate(`/advice/${item.id}`)}
                      className="group bg-white rounded-[16px] border border-[#E6E9E1] hover:border-[#C7D4C3] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-4 transition-all cursor-pointer shadow-[0_1px_2px_rgba(16,32,20,0.03)] hover:shadow-[0_4px_14px_rgba(18,67,36,0.06)]"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        {item.thumbnail ? (
                          <img
                            src={item.thumbnail}
                            alt={titleText}
                            className="w-[52px] h-[52px] rounded-[12px] object-cover border border-[#E2E6DD] shrink-0 bg-[#F4F6F0]"
                          />
                        ) : (
                          <LeafBadgeIcon />
                        )}

                        <div className="min-w-0">
                          <h2 className="text-[15.5px] font-bold text-[#18201B] group-hover:text-[#144726] truncate transition-colors">
                            {titleText}
                          </h2>
                          <p className="mt-0.5 text-[13px] text-[#5F6861]">
                            {metaText}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        {isUnclear ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate(`/advice/${item.id}`);
                            }}
                            className="inline-flex items-center rounded-full bg-[#FBEED2] hover:bg-[#F5E2B8] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#7A561E] transition-colors cursor-pointer"
                          >
                            {copy.unclearPhoto}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate(`/advice/${item.id}`);
                            }}
                            className="px-4 py-1.5 rounded-full bg-white group-hover:bg-[#22673A] text-[#1E2721] group-hover:text-white border border-[#DCE1D6] group-hover:border-[#22673A] text-[13px] font-semibold transition-colors cursor-pointer"
                          >
                            {copy.viewAdvice}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, item.id)}
                          aria-label={copy.deleteItem}
                          title={copy.deleteItem}
                          className="p-2 rounded-full text-[#8B968D] hover:text-[#A33D2E] hover:bg-[#FDF1EE] transition-colors cursor-pointer opacity-75 hover:opacity-100"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </section>

            {/* Right Column (4 cols): Scan Overview + Quick Scan CTA */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[84px]">
              <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
                <h2 className="text-[15.5px] font-bold text-[#18201B] mb-4">
                  {copy.summaryTitle}
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[12px] bg-[#F6F8F3] border border-[#E9EDE3] p-3.5">
                    <p className="text-[22px] font-bold text-[#144726] leading-tight">
                      {counts.total}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#5F6861]">
                      {copy.summaryTotal}
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#FDF7EA] border border-[#F1E2BF] p-3.5">
                    <p className="text-[22px] font-bold text-[#8A5F1B] leading-tight">
                      {counts.diseased}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#7A5B26]">
                      {copy.summaryDiseased}
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#EEF6F0] border border-[#D8E9DC] p-3.5">
                    <p className="text-[22px] font-bold text-[#1D5E34] leading-tight">
                      {counts.healthy}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#356345]">
                      {copy.summaryHealthy}
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#F6F7F4] border border-[#E6E9E1] p-3.5">
                    <p className="text-[22px] font-bold text-[#4C574F] leading-tight">
                      {counts.unclear}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#667168]">
                      {copy.summaryUnclear}
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-[#124324] text-white rounded-[20px] p-6 shadow-[0_4px_16px_rgba(18,67,36,0.16)]">
                <h2 className="text-[16.5px] font-bold text-white">
                  {copy.quickScanTitle}
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#D7E5DA]">
                  {copy.quickScanSubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate("/scan")}
                  className="mt-5 w-full h-[42px] rounded-[10px] bg-white hover:bg-[#EFF5EC] text-[#124324] text-[13.5px] font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <CameraIcon className="w-4 h-4" />
                  <span>{copy.goToScan}</span>
                </button>
              </section>
            </aside>
          </div>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
