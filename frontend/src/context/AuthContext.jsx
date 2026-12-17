import React, { createContext, useContext, useState } from "react";
import { APP_CONFIG } from "../config/env";

export const DEMO_ACCOUNTS = [
  {
    key: "farmer",
    fullName: "Demo Farmer",
    email: "demo@agriscan.lk",
    password: "demo1234",
    role: "farmer",
  },
  {
    key: "admin",
    fullName: "Admin Demo",
    email: "admin@agriscan.lk",
    password: "admin1234",
    role: "admin",
  },
];

function loadAccounts() {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKeys.accounts);
    const stored = raw ? JSON.parse(raw) : [];
    const merged = [...DEMO_ACCOUNTS];
    for (const acc of stored) {
      if (
        !merged.some(
          (item) => item.email.toLowerCase() === acc.email.toLowerCase()
        )
      ) {
        merged.push(acc);
      }
    }
    return merged;
  } catch {
    return [...DEMO_ACCOUNTS];
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKeys.session);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useState(loadAccounts);
  const [user, setUser] = useState(loadSession);

  const persistSession = (sessionUser) => {
    setUser(sessionUser);
    try {
      if (sessionUser) {
        localStorage.setItem(
          APP_CONFIG.storageKeys.session,
          JSON.stringify(sessionUser)
        );
      } else {
        localStorage.removeItem(APP_CONFIG.storageKeys.session);
      }
    } catch {
      // Ignore storage failures
    }
  };

  const login = async ({ email, password }) => {
    await new Promise((resolve) => setTimeout(resolve, 420));

    const matched = accounts.find(
      (acc) =>
        acc.email.toLowerCase() === email.trim().toLowerCase() &&
        acc.password === password
    );

    if (!matched) {
      return { ok: false, errorCode: "invalidCredentials" };
    }

    const sessionUser = {
      fullName: matched.fullName,
      email: matched.email,
      role: matched.role,
    };
    persistSession(sessionUser);
    return { ok: true, user: sessionUser };
  };

  const register = async ({ fullName, email, password }) => {
    await new Promise((resolve) => setTimeout(resolve, 480));

    const normalizedEmail = email.trim().toLowerCase();
    const exists = accounts.some(
      (acc) => acc.email.toLowerCase() === normalizedEmail
    );

    if (exists) {
      return { ok: false, errorCode: "emailExists" };
    }

    const newAccount = {
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      role: "farmer",
    };

    const nextAccounts = [...accounts, newAccount];
    setAccounts(nextAccounts);
    try {
      const customAccounts = nextAccounts.filter(
        (acc) =>
          !DEMO_ACCOUNTS.some(
            (demo) => demo.email.toLowerCase() === acc.email.toLowerCase()
          )
      );
      localStorage.setItem(
        APP_CONFIG.storageKeys.accounts,
        JSON.stringify(customAccounts)
      );
    } catch {
      // Ignore storage failures
    }

    const sessionUser = {
      fullName: newAccount.fullName,
      email: newAccount.email,
      role: newAccount.role,
    };
    persistSession(sessionUser);
    return { ok: true, user: sessionUser };
  };

  const logout = () => {
    persistSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
