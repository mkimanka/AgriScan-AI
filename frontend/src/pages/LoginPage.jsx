import React, { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import { AlertCircleIcon, SpinnerIcon } from "../components/Icons";
import { DEMO_ACCOUNTS, useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage({ onNavigate }) {
  const { t } = useLanguage();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState("");

  const copy = t.login;

  const validate = (values) => {
    const errs = {};
    if (!EMAIL_REGEX.test(values.email.trim())) {
      errs.email = copy.errors.emailInvalid;
    }
    if (!values.password) {
      errs.password = copy.errors.passwordRequired;
    }
    return errs;
  };

  const allErrors = validate(form);
  const getFieldError = (name) =>
    submitted || touched[name] ? allErrors[name] : undefined;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (authError) setAuthError("");
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleFillDemo = (demo) => {
    setForm({ email: demo.email, password: demo.password });
    setTouched({});
    setSubmitted(false);
    setAuthError("");
    showToast(copy.demoFilledToast, "info");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setAuthError("");

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await login({
        email: form.email,
        password: form.password,
      });

      if (!result.ok) {
        setAuthError(copy.errors[result.errorCode] || copy.errors.invalidCredentials);
        return;
      }

      showToast(`${copy.welcomeToast}, ${result.user.fullName}`);
      onNavigate("/scan");
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    "w-full h-[44px] rounded-[10px] bg-white px-3.5 text-[14px] text-[#18201B] placeholder:text-[#98A29A] border transition-colors focus:outline-none";
  const inputValidClass =
    "border-[#D9DDD4] focus:border-[#22673A] focus:ring-2 focus:ring-[#22673A]/15";
  const inputErrorClass =
    "border-[#B84A39] focus:border-[#B84A39] focus:ring-2 focus:ring-[#B84A39]/15";

  return (
    <AuthLayout>
      <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#18201B]">
        {copy.title}
      </h2>
      <p className="mt-1.5 text-[14px] text-[#5F6861] leading-relaxed">
        {copy.subtitle}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {/* Email */}
        <div>
          <label
            htmlFor="login-email"
            className="block text-[13px] font-semibold text-[#222924] mb-1.5"
          >
            {copy.emailLabel}
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={copy.emailPlaceholder}
            aria-invalid={Boolean(getFieldError("email"))}
            aria-describedby={
              getFieldError("email") ? "login-email-error" : undefined
            }
            className={`${inputBaseClass} ${
              getFieldError("email") ? inputErrorClass : inputValidClass
            }`}
          />
          {getFieldError("email") && (
            <p
              id="login-email-error"
              role="alert"
              className="mt-1.5 text-[12px] font-medium text-[#B84A39]"
            >
              {getFieldError("email")}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="login-password"
            className="block text-[13px] font-semibold text-[#222924] mb-1.5"
          >
            {copy.passwordLabel}
          </label>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(getFieldError("password"))}
              aria-describedby={
                getFieldError("password") ? "login-password-error" : undefined
              }
              className={`${inputBaseClass} pr-16 ${
                getFieldError("password") ? inputErrorClass : inputValidClass
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12.5px] font-semibold text-[#22673A] hover:text-[#164A28] cursor-pointer select-none"
            >
              {showPassword ? copy.hide : copy.show}
            </button>
          </div>
          {getFieldError("password") && (
            <p
              id="login-password-error"
              role="alert"
              className="mt-1.5 text-[12px] font-medium text-[#B84A39]"
            >
              {getFieldError("password")}
            </p>
          )}
        </div>

        {/* Invalid Credentials Alert */}
        {authError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-[10px] bg-[#FDF1EE] border border-[#E7B8AF] px-3.5 py-2.5 text-[12.5px] font-medium text-[#A33D2E]"
          >
            <AlertCircleIcon className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-[46px] rounded-[10px] bg-[#22673A] hover:bg-[#1B552F] active:bg-[#164526] disabled:opacity-70 text-white text-[14px] font-semibold transition-colors cursor-pointer shadow-[0_1px_2px_rgba(18,67,36,0.18)] inline-flex items-center justify-center gap-2"
          >
            {submitting && <SpinnerIcon className="w-4 h-4" />}
            <span>{submitting ? copy.submitting : copy.submit}</span>
          </button>
        </div>
      </form>

      {/* Switch to Register */}
      <p className="mt-5 text-center text-[13px] text-[#5B655E]">
        {copy.newToAgriScan}{" "}
        <button
          type="button"
          onClick={() => onNavigate("/register")}
          className="font-semibold text-[#22673A] underline underline-offset-2 hover:text-[#164A28] cursor-pointer"
        >
          {copy.createAccount}
        </button>
      </p>

      {/* Demo Credentials */}
      <div className="mt-5 space-y-2.5">
        {DEMO_ACCOUNTS.map((demo) => {
          const label =
            demo.key === "farmer" ? copy.farmerDemoLabel : copy.adminDemoLabel;
          return (
            <button
              key={demo.key}
              type="button"
              title={copy.clickToFill}
              onClick={() => handleFillDemo(demo)}
              className="w-full rounded-[10px] bg-[#FBEED2] hover:bg-[#F7E5BF] active:bg-[#F3DCAD] px-4 py-2.5 text-center text-[12.5px] font-medium text-[#2F2B23] transition-colors cursor-pointer"
            >
              {label}: {demo.email} / {demo.password}
            </button>
          );
        })}
      </div>
    </AuthLayout>
  );
}
