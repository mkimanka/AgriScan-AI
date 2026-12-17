import React, { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import { AlertCircleIcon, SpinnerIcon } from "../components/Icons";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getPasswordStrength(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;
  return Math.max(1, Math.min(4, score));
}

const STRENGTH_COLORS = [
  "bg-[#C45542]",
  "bg-[#D48A2B]",
  "bg-[#5E9E45]",
  "bg-[#22673A]",
];

export default function RegisterPage({ onNavigate }) {
  const { t } = useLanguage();
  const { register } = useAuth();
  const { showToast } = useToast();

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
  const [serverError, setServerError] = useState("");

  const copy = t.register;

  const validate = (values) => {
    const errs = {};
    if (!values.fullName.trim()) {
      errs.fullName = copy.errors.fullNameRequired;
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      errs.email = copy.errors.emailInvalid;
    }
    if (values.password.length < 8) {
      errs.password = copy.errors.passwordShort;
    }
    if (!values.confirmPassword || values.confirmPassword !== values.password) {
      errs.confirmPassword = copy.errors.confirmMismatch;
    }
    return errs;
  };

  const allErrors = validate(form);
  const getFieldError = (name) =>
    submitted || touched[name] ? allErrors[name] : undefined;

  const strength = getPasswordStrength(form.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (serverError) setServerError("");
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError("");

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await register({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
      });

      if (!result.ok) {
        setServerError(copy.errors[result.errorCode] || copy.errors.emailExists);
        return;
      }

      showToast(copy.createdToast);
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
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-[13px] font-semibold text-[#222924] mb-1.5"
          >
            {copy.fullNameLabel}
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={copy.fullNamePlaceholder}
            aria-invalid={Boolean(getFieldError("fullName"))}
            aria-describedby={
              getFieldError("fullName") ? "fullName-error" : undefined
            }
            className={`${inputBaseClass} ${
              getFieldError("fullName") ? inputErrorClass : inputValidClass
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
            {copy.emailLabel}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={copy.emailPlaceholder}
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
            {copy.passwordLabel}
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
              placeholder={copy.passwordPlaceholder}
              aria-invalid={Boolean(getFieldError("password"))}
              aria-describedby={
                getFieldError("password") ? "password-error" : undefined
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

          {form.password.length > 0 && (
            <div className="mt-2">
              <div className="flex gap-1.5" aria-hidden="true">
                {[1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      level <= strength
                        ? STRENGTH_COLORS[strength - 1]
                        : "bg-[#E2E6DD]"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1 text-[11.5px] text-[#5F6861]">
                {copy.strengthLabel}:{" "}
                <span className="font-semibold text-[#222924]">
                  {copy.strengthLevels[strength - 1]}
                </span>
              </p>
            </div>
          )}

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
            {copy.confirmPasswordLabel}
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
              placeholder={copy.confirmPasswordPlaceholder}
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
              {showConfirmPassword ? copy.hide : copy.show}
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

        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-[10px] bg-[#FDF1EE] border border-[#E7B8AF] px-3.5 py-2.5 text-[12.5px] font-medium text-[#A33D2E]"
          >
            <AlertCircleIcon className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-1.5">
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

      {/* Footer Link */}
      <p className="mt-5 text-center text-[13px] text-[#5B655E]">
        {copy.alreadyHaveAccount}{" "}
        <button
          type="button"
          onClick={() => onNavigate("/login")}
          className="font-semibold text-[#22673A] underline underline-offset-2 hover:text-[#164A28] cursor-pointer"
        >
          {copy.logIn}
        </button>
      </p>
    </AuthLayout>
  );
}
