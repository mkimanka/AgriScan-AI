import React, { useState } from "react";
import { AgriScanLogo } from "../components/AgriScanLogo";

const COPY = {
  en: {
    brand: "AgriScan AI",
    headline: "Know what's wrong with the leaf before it spreads.",
    bullets: [
      "Photograph a leaf and get a diagnosis in seconds.",
      "Treatment advice in English and Sinhala.",
      "Organic and chemical options, with prevention tips.",
    ],
    title: "Create your account",
    subtitle: "It takes less than a minute.",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "Nimal Perera",
    emailLabel: "Email",
    emailPlaceholder: "nimal@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "At least 8 characters",
    confirmPasswordLabel: "Confirm password",
    confirmPasswordPlaceholder: "Re-enter your password",
    show: "Show",
    hide: "Hide",
    submit: "Create account",
    submitting: "Creating account...",
    alreadyHaveAccount: "Already have an account?",
    logIn: "Log in",
    errors: {
      fullNameRequired: "Enter your full name.",
      emailInvalid: "Enter a valid email address.",
      passwordShort: "Use at least 8 characters.",
      confirmMismatch: "Passwords do not match.",
    },
  },
  si: {
    brand: "AgriScan AI",
    headline: "රෝගය පැතිරීමට පෙර පත්‍රයේ ගැටලුව හඳුනාගන්න.",
    bullets: [
      "පත්‍රයක ඡායාරූපයක් ගෙන තත්පර කිහිපයකින් රෝගය හඳුනාගන්න.",
      "ඉංග්‍රීසි සහ සිංහල භාෂාවලින් ප්‍රතිකාර උපදෙස් ලබාගන්න.",
      "කාබනික හා රසායනික ප්‍රතිකාර සහ වළක්වා ගැනීමේ උපදෙස් සමඟින්.",
    ],
    title: "ඔබේ ගිණුම සාදන්න",
    subtitle: "මේ සඳහා ගතවන්නේ විනාඩියකටත් අඩු කාලයකි.",
    fullNameLabel: "සම්පූර්ණ නම",
    fullNamePlaceholder: "නිමල් පෙරේරා",
    emailLabel: "විද්‍යුත් තැපෑල (Email)",
    emailPlaceholder: "nimal@example.com",
    passwordLabel: "මුරපදය",
    passwordPlaceholder: "අවම වශයෙන් අක්ෂර 8 ක්",
    confirmPasswordLabel: "මුරපදය තහවුරු කරන්න",
    confirmPasswordPlaceholder: "මුරපදය නැවත ඇතුළත් කරන්න",
    show: "පෙන්වන්න",
    hide: "සඟවන්න",
    submit: "ගිණුම සාදන්න",
    submitting: "ගිණුම සාදමින් පවතී...",
    alreadyHaveAccount: "දැනටමත් ගිණුමක් තිබේද?",
    logIn: "පිවිසෙන්න",
    errors: {
      fullNameRequired: "ඔබේ සම්පූර්ණ නම ඇතුළත් කරන්න.",
      emailInvalid: "වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.",
      passwordShort: "අවම වශයෙන් අක්ෂර 8 ක් භාවිතා කරන්න.",
      confirmMismatch: "මුරපද දෙක නොගැලපේ.",
    },
  },
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage({
  lang = "en",
  onLangChange,
  onRegisterSuccess,
  onLoginClick,
}) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const t = COPY[lang] || COPY.en;

  const validate = (values) => {
    const errs = {};

    if (!values.fullName.trim()) {
      errs.fullName = t.errors.fullNameRequired;
    }

    if (!EMAIL_REGEX.test(values.email.trim())) {
      errs.email = t.errors.emailInvalid;
    }

    if (values.password.length < 8) {
      errs.password = t.errors.passwordShort;
    }

    if (
      !values.confirmPassword ||
      values.confirmPassword !== values.password
    ) {
      errs.confirmPassword = t.errors.confirmMismatch;
    }

    return errs;
  };

  const allErrors = validate(form);

  const getFieldError = (name) =>
    submitted || touched[name] ? allErrors[name] : undefined;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      // Simulated registration request until backend auth endpoint is added
      await new Promise((resolve) => setTimeout(resolve, 600));
      if (onRegisterSuccess) {
        onRegisterSuccess({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
        });
      }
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
            {t.headline}
          </h1>

          <ul className="mt-6 space-y-3.5">
            {t.bullets.map((item) => (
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
          <div
            className="inline-flex items-center rounded-full bg-white p-1 border border-[#E2E5DC] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onLangChange?.("en")}
              className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-[#22673A] text-white"
                  : "text-[#4C574F] hover:text-[#18201B]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLangChange?.("si")}
              className={`px-3.5 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                lang === "si"
                  ? "bg-[#22673A] text-white font-semibold"
                  : "text-[#4C574F] hover:text-[#18201B]"
              }`}
            >
              සිං
            </button>
          </div>
        </div>

        {/* Centered Registration Form */}
        <div className="flex-1 flex items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-[380px]">
            <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#18201B]">
              {t.title}
            </h2>
            <p className="mt-1.5 text-[14px] text-[#5F6861] leading-relaxed">
              {t.subtitle}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[13px] font-semibold text-[#222924] mb-1.5"
                >
                  {t.fullNameLabel}
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={t.fullNamePlaceholder}
                  aria-invalid={Boolean(getFieldError("fullName"))}
                  aria-describedby={
                    getFieldError("fullName") ? "fullName-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    getFieldError("fullName")
                      ? inputErrorClass
                      : inputValidClass
                  }`}
                />
                {getFieldError("fullName") && (
                  <p
                    id="fullName-error"
                    role="alert"
                    className="mt-1.5 text-[12px] font-medium text-[#B84A39]"
                  >
                    {getFieldError("fullName")}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[13px] font-semibold text-[#222924] mb-1.5"
                >
                  {t.emailLabel}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={t.emailPlaceholder}
                  aria-invalid={Boolean(getFieldError("email"))}
                  aria-describedby={
                    getFieldError("email") ? "email-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    getFieldError("email") ? inputErrorClass : inputValidClass
                  }`}
                />
                {getFieldError("email") && (
                  <p
                    id="email-error"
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
                  htmlFor="password"
                  className="block text-[13px] font-semibold text-[#222924] mb-1.5"
                >
                  {t.passwordLabel}
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t.passwordPlaceholder}
                    aria-invalid={Boolean(getFieldError("password"))}
                    aria-describedby={
                      getFieldError("password") ? "password-error" : undefined
                    }
                    className={`${inputBaseClass} pr-16 ${
                      getFieldError("password")
                        ? inputErrorClass
                        : inputValidClass
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12.5px] font-semibold text-[#22673A] hover:text-[#164A28] cursor-pointer select-none"
                  >
                    {showPassword ? t.hide : t.show}
                  </button>
                </div>
                {getFieldError("password") && (
                  <p
                    id="password-error"
                    role="alert"
                    className="mt-1.5 text-[12px] font-medium text-[#B84A39]"
                  >
                    {getFieldError("password")}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-[13px] font-semibold text-[#222924] mb-1.5"
                >
                  {t.confirmPasswordLabel}
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t.confirmPasswordPlaceholder}
                    aria-invalid={Boolean(getFieldError("confirmPassword"))}
                    aria-describedby={
                      getFieldError("confirmPassword")
                        ? "confirmPassword-error"
                        : undefined
                    }
                    className={`${inputBaseClass} pr-16 ${
                      getFieldError("confirmPassword")
                        ? inputErrorClass
                        : inputValidClass
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12.5px] font-semibold text-[#22673A] hover:text-[#164A28] cursor-pointer select-none"
                  >
                    {showConfirmPassword ? t.hide : t.show}
                  </button>
                </div>
                {getFieldError("confirmPassword") && (
                  <p
                    id="confirmPassword-error"
                    role="alert"
                    className="mt-1.5 text-[12px] font-medium text-[#B84A39]"
                  >
                    {getFieldError("confirmPassword")}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-1.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-[46px] rounded-[10px] bg-[#22673A] hover:bg-[#1B552F] active:bg-[#164526] disabled:opacity-70 text-white text-[14px] font-semibold transition-colors cursor-pointer shadow-[0_1px_2px_rgba(18,67,36,0.18)]"
                >
                  {submitting ? t.submitting : t.submit}
                </button>
              </div>
            </form>

            {/* Footer Link */}
            <p className="mt-5 text-center text-[13px] text-[#5B655E]">
              {t.alreadyHaveAccount}{" "}
              <button
                type="button"
                onClick={onLoginClick}
                className="font-semibold text-[#22673A] underline underline-offset-2 hover:text-[#164A28] cursor-pointer"
              >
                {t.logIn}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
