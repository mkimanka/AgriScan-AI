import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { AgriScanLogo } from "./AgriScanLogo";
import LanguageToggle from "./LanguageToggle";

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "DF"
  );
}

export default function FarmerNavbar({
  activeRoute = "/scan",
  onNavigate,
  historyCount = 0,
}) {
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  const displayName = user?.fullName || t.nav.defaultUser;

  const handleLogout = () => {
    logout();
    onNavigate("/login");
  };

  return (
    <header className="w-full sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E5E9DF]">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => onNavigate("/scan")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <AgriScanLogo
            className="w-[28px] h-[28px] transition-transform duration-200 group-hover:scale-105"
            bracketColor="#1F6337"
            leafColor="#65A83B"
            veinColor="#FFFFFF"
            strokeWidth={2.3}
          />
          <span className="text-[16px] font-bold tracking-[-0.015em] text-[#144726]">
            {t.brand}
          </span>
        </button>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-1.5 order-3 sm:order-2 w-full sm:w-auto justify-center"
        >
          <button
            type="button"
            onClick={() => onNavigate("/scan")}
            aria-current={activeRoute === "/scan" ? "page" : undefined}
            className={`px-5 py-1.5 rounded-full text-[13.5px] transition-colors cursor-pointer ${
              activeRoute === "/scan"
                ? "bg-[#22673A] text-white font-semibold shadow-[0_1px_2px_rgba(18,67,36,0.16)]"
                : "text-[#465149] hover:text-[#18201B] hover:bg-[#EFF3EB] font-medium"
            }`}
          >
            {t.nav.scan}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/history")}
            aria-current={activeRoute === "/history" ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13.5px] transition-colors cursor-pointer ${
              activeRoute === "/history"
                ? "bg-[#22673A] text-white font-semibold shadow-[0_1px_2px_rgba(18,67,36,0.16)]"
                : "text-[#465149] hover:text-[#18201B] hover:bg-[#EFF3EB] font-medium"
            }`}
          >
            <span>{t.nav.history}</span>
            {historyCount > 0 && (
              <span
                className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-semibold ${
                  activeRoute === "/history"
                    ? "bg-white/20 text-white"
                    : "bg-[#E2EAD9] text-[#1D5931]"
                }`}
              >
                {historyCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right: Language Switcher, User Profile, Log out */}
        <div className="flex items-center gap-3 order-2 sm:order-3">
          <LanguageToggle />

          <div className="hidden md:flex items-center gap-2 pl-1">
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full bg-[#E6F1E8] text-[#19562F] text-[11.5px] font-bold inline-flex items-center justify-center border border-[#D4E6D8]"
            >
              {getInitials(displayName)}
            </span>
            <span className="text-[13px] font-medium text-[#4A564D]">
              {displayName}
            </span>
            {user?.role === "admin" && (
              <span className="rounded-full bg-[#E6F2E9] text-[#1D5A32] px-2 py-0.5 text-[11px] font-semibold">
                {t.nav.adminBadge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-1.5 rounded-full bg-[#F6F8F3] hover:bg-[#EAEFE6] active:bg-[#E2E8DD] border border-[#DCE1D6] text-[13px] font-semibold text-[#1E2721] transition-colors cursor-pointer"
          >
            {t.nav.logOut}
          </button>
        </div>
      </div>
    </header>
  );
}
