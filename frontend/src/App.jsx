import React, { useState } from "react";
import RegisterPage from "./pages/RegisterPage";

// Model eka train karanakan true thiyanna; backend haduwama false karanna
const USE_MOCK = true;
const API_URL = "http://localhost:8000/predict";

const MOCK_RESPONSE = {
  status: "success",
  disease_code: "Tomato___Early_blight",
  confidence: 95.8,
  details: {
    en: {
      crop: "Tomato",
      disease_name: "Early Blight",
      symptoms: "Dark brown circular spots with concentric rings on older lower leaves, surrounded by yellow halos.",
      organic_remedy: "Remove infected leaves immediately. Spray Neem oil solution or copper-based organic fungicide every 7 days.",
      chemical_treatment: "Apply fungicides containing Mancozeb or Chlorothalonil according to label instructions.",
      prevention: "Avoid overhead watering, ensure proper plant spacing for airflow, and practice crop rotation."
    },
    si: {
      crop: "තක්කාලි (Tomato)",
      disease_name: "මුල් අංගමාරය (Early Blight)",
      symptoms: "පහළ පැරණි පත්‍ර වල කහ පැහැති වළල්ලකින් වට වූ තද දුඹුරු පැහැති වෘත්තාකාර ලප ඇති වීම.",
      organic_remedy: "ආසාදිත පත්‍ර වහාම ඉවත් කරන්න. සතියකට වරක් කොහොඹ තෙල් (Neem oil) ද්‍රාවණය ඉසින්න.",
      chemical_treatment: "Mancozeb හෝ Chlorothalonil අඩංගු දිලීර නාශකයක් නිර්දේශිත මාත්‍රාවට භාවිතා කරන්න.",
      prevention: "පත්‍ර තෙමෙන පරිදි ජලය දැමීමෙන් වළකින්න. පැළ අතර හොඳින් වාතාශ්‍රය ලැබෙන සේ සිටුවන්න."
    }
  }
};

export default function App() {
  const [view, setView] = useState("register"); // 'register' or 'scanner'
  const [user, setUser] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [lang, setLang] = useState("en"); // 'en' or 'si'
  const [activeTab, setActiveTab] = useState("symptoms");

  const handleRegisterSuccess = (newUser) => {
    setUser(newUser);
    setView("scanner");
  };

  if (view === "register") {
    return (
      <RegisterPage
        lang={lang}
        onLangChange={setLang}
        onRegisterSuccess={handleRegisterSuccess}
        onLoginClick={() => setView("scanner")}
      />
    );
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handleReset = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    setLoading(true);
    setError(null);

    try {
      if (USE_MOCK) {
        // Fake API delay for UI testing
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setResult(MOCK_RESPONSE);
      } else {
        const formData = new FormData();
        formData.append("file", selectedImage);

        const response = await fetch(API_URL, {
          method: "POST",
          body: formData,
        });
        const data = await response.json();

        if (data.status === "low_confidence") {
          setError(data.message);
        } else {
          setResult(data);
        }
      }
    } catch (err) {
      setError("Server connection failed. Backend eka run wenawada balanna.");
    } finally {
      setLoading(false);
    }
  };

  const info = result ? result.details[lang] : null;

  return (
    <div className="min-h-screen bg-emerald-50 text-slate-800 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-emerald-900">
              AgriScan AI
            </h1>
            <p className="text-sm text-emerald-700">
              Crop Disease Detection & Treatment Assistant
            </p>
          </div>

          {/* Language Switcher & Auth Action */}
          <div className="flex items-center gap-3">
            {user && (
              <span className="hidden sm:inline text-sm text-emerald-800 font-medium">
                {user.fullName}
              </span>
            )}
            <div className="bg-white rounded-lg p-1 shadow-sm border border-emerald-200 flex">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                  lang === "en" ? "bg-emerald-600 text-white" : "text-slate-600"
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang("si")}
                className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                  lang === "si" ? "bg-emerald-600 text-white" : "text-slate-600"
                }`}
              >
                සිංහල
              </button>
            </div>
            <button
              onClick={() => {
                setUser(null);
                setView("register");
              }}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-emerald-800 bg-white border border-emerald-200 hover:bg-emerald-50 transition cursor-pointer"
            >
              {user
                ? lang === "en"
                  ? "Sign out"
                  : "ඉවත් වන්න"
                : lang === "en"
                ? "Register"
                : "ලියාපදිංචිය"}
            </button>
          </div>
        </header>

        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-emerald-100">
          {!previewUrl ? (
            <label className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-emerald-300 rounded-xl cursor-pointer bg-emerald-50/50 hover:bg-emerald-50 transition">
              <span className="text-4xl mb-2">🌿</span>
              <span className="font-semibold text-emerald-800">
                {lang === "en"
                  ? "Click to upload or capture a leaf photo"
                  : "පත්‍රයක ඡායාරූපයක් මෙතැනින් ඇතුළත් කරන්න"}
              </span>
              <span className="text-xs text-slate-500 mt-1">
                JPG, PNG, WEBP (Clear close-up of a single leaf)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          ) : (
            <div className="flex flex-col items-center">
              <img
                src={previewUrl}
                alt="Selected leaf"
                className="max-h-72 rounded-xl object-contain border border-slate-200 mb-4"
              />
              <div className="flex gap-3">
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-sm"
                >
                  {loading
                    ? lang === "en"
                      ? "Analyzing..."
                      : "පරීක්ෂා කරමින් පවතී..."
                    : lang === "en"
                    ? "Detect Disease"
                    : "රෝගය හඳුනාගන්න"}
                </button>
                <button
                  onClick={handleReset}
                  disabled={loading}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-4 py-2.5 rounded-xl transition"
                >
                  {lang === "en" ? "Clear" : "ඉවත් කරන්න"}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-300 text-amber-800 rounded-xl text-sm text-center">
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* Results Card */}
        {result && info && (
          <div className="bg-white rounded-2xl shadow-md p-6 border border-emerald-100">
            <div className="flex flex-wrap justify-between items-start gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  {info.crop}
                </span>
                <h2 className="text-2xl font-bold text-slate-900">
                  {info.disease_name}
                </h2>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-sm font-bold px-3 py-1 rounded-full">
                {result.confidence}% Match
              </span>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2 overflow-x-auto py-4 border-b border-slate-100">
              {[
                { id: "symptoms", label: lang === "en" ? "Symptoms" : "රෝග ලක්ෂණ" },
                { id: "organic_remedy", label: lang === "en" ? "Organic Remedy" : "කාබනික ප්‍රතිකාර" },
                { id: "chemical_treatment", label: lang === "en" ? "Chemical Treatment" : "රසායනික ප්‍රතිකාර" },
                { id: "prevention", label: lang === "en" ? "Prevention" : "වළක්වා ගැනීම" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                    activeTab === tab.id
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="pt-4 text-slate-700 leading-relaxed">
              <p>{info[activeTab]}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
