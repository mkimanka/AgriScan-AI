import React, { useCallback, useEffect, useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ToastProvider } from "./context/ToastContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import FarmerScanPage from "./pages/FarmerScanPage";
import HistoryPage from "./pages/HistoryPage";
import ScanAdvicePage from "./pages/ScanAdvicePage";
import {
  clearUserScanHistory,
  deleteScanEntry,
  loadScanHistory,
  saveScanEntry,
} from "./services/scanService";

const AUTH_ROUTES = new Set(["/login", "/register"]);

const ROUTE_TITLES = {
  "/login": "Log in — AgriScan AI",
  "/register": "Create account — AgriScan AI",
  "/scan": "Scan — AgriScan AI",
  "/history": "Your scans — AgriScan AI",
};

function isAdviceRoute(pathname) {
  return pathname.startsWith("/advice/") && pathname.length > "/advice/".length;
}

function isProtectedRoute(pathname) {
  return (
    pathname === "/scan" || pathname === "/history" || isAdviceRoute(pathname)
  );
}

function resolvePath(pathname, isAuthenticated) {
  if (isAuthenticated) {
    return isProtectedRoute(pathname) ? pathname : "/scan";
  }
  return AUTH_ROUTES.has(pathname) ? pathname : "/login";
}

function AppRouter() {
  const { user, isAuthenticated } = useAuth();

  const [path, setPath] = useState(() =>
    resolvePath(window.location.pathname, isAuthenticated)
  );
  const [history, setHistory] = useState(() => loadScanHistory(user?.email));

  const navigate = useCallback((nextPath, { replace = false } = {}) => {
    if (window.location.pathname !== nextPath) {
      if (replace) {
        window.history.replaceState({}, "", nextPath);
      } else {
        window.history.pushState({}, "", nextPath);
      }
    }
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Keep URL aligned with auth state on mount and auth transitions
  useEffect(() => {
    const resolved = resolvePath(window.location.pathname, isAuthenticated);
    if (resolved !== path || window.location.pathname !== resolved) {
      navigate(resolved, { replace: true });
    }
  }, [isAuthenticated, path, navigate]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const resolved = resolvePath(window.location.pathname, isAuthenticated);
      if (window.location.pathname !== resolved) {
        window.history.replaceState({}, "", resolved);
      }
      setPath(resolved);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [isAuthenticated]);

  // Update document title per page
  useEffect(() => {
    if (isAdviceRoute(path)) {
      document.title = "Treatment Advice — AgriScan AI";
    } else {
      document.title = ROUTE_TITLES[path] || "AgriScan AI";
    }
  }, [path]);

  // Reload scan history whenever the active user changes
  useEffect(() => {
    setHistory(loadScanHistory(user?.email));
  }, [user?.email]);

  const handleScanSaved = (entry) => {
    saveScanEntry(entry);
    setHistory(loadScanHistory(user?.email));
  };

  const handleDeleteHistoryItem = (id) => {
    deleteScanEntry(id);
    setHistory(loadScanHistory(user?.email));
  };

  const handleClearHistory = () => {
    clearUserScanHistory(user?.email);
    setHistory([]);
  };

  if (path === "/register") {
    return <RegisterPage onNavigate={navigate} />;
  }

  if (path === "/login") {
    return <LoginPage onNavigate={navigate} />;
  }

  if (isAdviceRoute(path)) {
    const adviceId = decodeURIComponent(path.slice("/advice/".length));
    const selectedScan = history.find((item) => item.id === adviceId) || null;
    return (
      <ScanAdvicePage
        scan={selectedScan}
        history={history}
        onNavigate={navigate}
        onDeleteItem={handleDeleteHistoryItem}
      />
    );
  }

  if (path === "/history") {
    return (
      <HistoryPage
        onNavigate={navigate}
        history={history}
        onDeleteItem={handleDeleteHistoryItem}
        onClearAll={handleClearHistory}
      />
    );
  }

  return (
    <FarmerScanPage
      onNavigate={navigate}
      history={history}
      onScanSaved={handleScanSaved}
    />
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ToastProvider>
          <AppRouter />
        </ToastProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
