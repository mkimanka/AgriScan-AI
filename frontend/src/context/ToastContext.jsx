import React, { createContext, useCallback, useContext, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message, variant = "success") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
      setTimeout(() => dismiss(id), 3200);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-[340px] pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-[12px] px-4 py-3 text-[13px] font-medium shadow-[0_8px_24px_rgba(16,32,20,0.14)] border animate-[fadeSlideUp_0.22s_ease-out] ${
              toast.variant === "error"
                ? "bg-[#FDF1EE] border-[#E7B8AF] text-[#9E392B]"
                : toast.variant === "info"
                ? "bg-white border-[#DDE2D8] text-[#1D2620]"
                : "bg-[#124324] border-[#1D5A33] text-white"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full shrink-0 ${
                toast.variant === "error"
                  ? "bg-[#C45542]"
                  : toast.variant === "info"
                  ? "bg-[#22673A]"
                  : "bg-[#8CC650]"
              }`}
            />
            <span className="leading-snug">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
