export const APP_CONFIG = {
  appName: "AgriScan AI",
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  useMock:
    import.meta.env.VITE_USE_MOCK !== undefined
      ? import.meta.env.VITE_USE_MOCK === "true"
      : true,
  maxFileSizeBytes: 8 * 1024 * 1024, // 8 MB
  allowedImageTypes: ["image/jpeg", "image/png", "image/webp"],
  storageKeys: {
    lang: "agriscan_lang",
    session: "agriscan_session",
    accounts: "agriscan_accounts",
    history: "agriscan_scan_history",
  },
};
