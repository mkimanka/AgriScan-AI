import React, { useEffect, useRef, useState } from "react";
import AppFooter from "../components/AppFooter";
import DiagnosisResultCard from "../components/DiagnosisResultCard";
import FarmerNavbar from "../components/FarmerNavbar";
import {
  AlertCircleIcon,
  CameraIcon,
  ClockIcon,
  ImageIcon,
  SpinnerIcon,
} from "../components/Icons";
import { APP_CONFIG } from "../config/env";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import {
  analyzeLeafImage,
  createThumbnailDataUrl,
} from "../services/scanService";

/**
 * Creates a clean synthetic leaf sample File offline for one-click Demo Mode testing.
 */
function generateSampleLeafFile(type) {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext("2d");

    // Natural dark foliage studio background matching AgriScan leaf preview
    ctx.fillStyle = "#3E5D28";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Organic leaf silhouette
    ctx.save();
    ctx.translate(320, 248);
    ctx.rotate(-0.34);

    ctx.beginPath();
    ctx.moveTo(-165, 0);
    ctx.bezierCurveTo(-95, -125, 95, -125, 165, 0);
    ctx.bezierCurveTo(95, 125, -95, 125, -165, 0);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-150, -90, 150, 90);
    if (type === "potato") {
      grad.addColorStop(0, "#6EB043");
      grad.addColorStop(1, "#3A7228");
    } else {
      grad.addColorStop(0, "#7AC04B");
      grad.addColorStop(1, "#41802D");
    }
    ctx.fillStyle = grad;
    ctx.fill();

    // Central vein
    ctx.strokeStyle = "rgba(235, 248, 212, 0.72)";
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-155, 0);
    ctx.lineTo(148, 0);
    ctx.stroke();

    // Characteristic disease spots for demo clarity
    const spots =
      type === "potato"
        ? [
            { x: -38, y: -22, r: 24, core: "#49311F" },
            { x: 46, y: 24, r: 28, core: "#3D2818" },
            { x: 18, y: -42, r: 15, core: "#523722" },
          ]
        : [
            { x: -24, y: -14, r: 23, core: "#6E4A22" },
            { x: 34, y: 26, r: 18, core: "#66431E" },
            { x: 76, y: -12, r: 11, core: "#744F24" },
          ];

    spots.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.core;
      ctx.fill();
    });

    ctx.restore();

    canvas.toBlob(
      (blob) => {
        const filename =
          type === "potato"
            ? "sample-potato-late-blight.jpg"
            : "sample-tomato-early-blight.jpg";
        resolve(new File([blob], filename, { type: "image/jpeg" }));
      },
      "image/jpeg",
      0.9
    );
  });
}

function ViewfinderCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 w-8 h-8 border-t-[2.5px] border-l-[2.5px] border-[#8CC650] rounded-tl-[5px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 w-8 h-8 border-t-[2.5px] border-r-[2.5px] border-[#8CC650] rounded-tr-[5px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 w-8 h-8 border-b-[2.5px] border-l-[2.5px] border-[#8CC650] rounded-bl-[5px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 w-8 h-8 border-b-[2.5px] border-r-[2.5px] border-[#8CC650] rounded-br-[5px]"
      />
    </>
  );
}

export default function FarmerScanPage({
  onNavigate,
  history = [],
  onScanSaved,
}) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [lastScanId, setLastScanId] = useState(null);
  const [error, setError] = useState(null);

  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const copy = t.scan;

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const processFile = (file) => {
    if (!file) return;

    if (!APP_CONFIG.allowedImageTypes.includes(file.type)) {
      setError(copy.errors.invalidType);
      return;
    }

    if (file.size > APP_CONFIG.maxFileSizeBytes) {
      setError(copy.errors.tooLarge);
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handleFileInputChange = (e) => {
    processFile(e.target.files?.[0]);
    e.target.value = "";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const handleLoadSample = async (sampleType) => {
    const file = await generateSampleLeafFile(sampleType);
    processFile(file);
  };

  const handleReset = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setLastScanId(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage || loading) return;
    setLoading(true);
    setError(null);

    try {
      const [response, thumbnail] = await Promise.all([
        analyzeLeafImage(selectedImage),
        createThumbnailDataUrl(selectedImage),
      ]);

      if (!response.ok) {
        setError(
          response.message ||
            copy.errors[response.errorCode] ||
            copy.errors.serverFailed
        );
        return;
      }

      setResult(response.data);

      const scanEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        userEmail: user?.email || null,
        fileName: selectedImage.name,
        thumbnail,
        createdAt: new Date().toISOString(),
        ...response.data,
      };

      setLastScanId(scanEntry.id);
      onScanSaved?.(scanEntry);
      showToast(copy.savedToast);
    } finally {
      setLoading(false);
    }
  };

  const recentScans = history.slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F0] text-[#18201B]">
      <FarmerNavbar
        activeRoute="/scan"
        onNavigate={onNavigate}
        historyCount={history.length}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-7 pb-12">
        {/* Top Hero + Quick Stats Strip */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 animate-[fadeSlideUp_0.25s_ease-out]">
          <div className="max-w-[680px]">
            <h1 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.14] tracking-[-0.025em] text-[#144726]">
              {copy.headlineLine1}
              <br className="hidden sm:inline" /> {copy.headlineLine2}
            </h1>
            <p className="mt-2.5 text-[14.5px] text-[#566259] leading-relaxed">
              {copy.subtitle}
            </p>

            {APP_CONFIG.useMock && (
              <div className="mt-3.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FBEED2] px-3.5 py-1 text-[12px] font-semibold text-[#7A561E]">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#B98225]"
                  />
                  {copy.demoBadge}
                </span>
              </div>
            )}
          </div>

          {/* Summary Stat Cards */}
          <div className="grid grid-cols-3 gap-3 sm:gap-3.5 shrink-0">
            <div className="bg-white rounded-[14px] border border-[#E6E9E1] px-4 py-3.5 min-w-[120px] sm:min-w-[145px] shadow-[0_1px_2px_rgba(16,32,20,0.03)]">
              <p className="text-[19px] sm:text-[21px] font-bold text-[#144726] leading-tight">
                {copy.stats.cropsValue}
              </p>
              <p className="mt-0.5 text-[12px] text-[#606B62]">
                {copy.stats.cropsLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("/history")}
              className="text-left bg-white hover:border-[#C7D4C3] rounded-[14px] border border-[#E6E9E1] px-4 py-3.5 min-w-[120px] sm:min-w-[145px] shadow-[0_1px_2px_rgba(16,32,20,0.03)] transition-colors cursor-pointer"
            >
              <p className="text-[19px] sm:text-[21px] font-bold text-[#144726] leading-tight">
                {history.length}
              </p>
              <p className="mt-0.5 text-[12px] text-[#606B62]">
                {copy.stats.scansLabel}
              </p>
            </button>

            <div className="bg-white rounded-[14px] border border-[#E6E9E1] px-4 py-3.5 min-w-[120px] sm:min-w-[145px] shadow-[0_1px_2px_rgba(16,32,20,0.03)]">
              <p className="text-[19px] sm:text-[21px] font-bold text-[#144726] leading-tight">
                {copy.stats.speedValue}
              </p>
              <p className="mt-0.5 text-[12px] text-[#606B62]">
                {copy.stats.speedLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 12-Column Main Workspace */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (7 cols): Leaf Photo Scanner */}
          <section className="lg:col-span-7 bg-white rounded-[20px] border border-[#E6E9E1] p-5 sm:p-7 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h2 className="text-[16px] font-bold text-[#18201B]">
                {copy.photoCardTitle}
              </h2>
              <span className="text-[12.5px] text-[#6B756D]">
                {copy.photoCardHint}
              </span>
            </div>

            {/* Hidden File Inputs */}
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileInputChange}
              className="hidden"
            />
            <input
              ref={galleryInputRef}
              type="file"
              accept={APP_CONFIG.allowedImageTypes.join(",")}
              onChange={handleFileInputChange}
              className="hidden"
            />

            {!previewUrl ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative min-h-[420px] lg:min-h-[470px] rounded-[16px] border-[1.5px] border-dashed flex flex-col items-center justify-center p-7 text-center transition-all ${
                  isDragging
                    ? "border-[#22673A] bg-[#E8F2E4] scale-[0.996]"
                    : "border-[#CFD6C8] bg-[#F4F6F1]"
                }`}
              >
                <ViewfinderCorners />

                <p className="text-[16.5px] font-bold text-[#1B231E]">
                  {isDragging ? copy.dropActive : copy.dropTitle}
                </p>
                <p className="mt-1 text-[13px] text-[#6B756D]">
                  {copy.dropSubtitle}
                </p>

                <div className="mt-6 w-full max-w-[260px] flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="w-full h-[44px] rounded-[10px] bg-[#22673A] hover:bg-[#1B552F] active:bg-[#164526] text-white text-[14px] font-semibold transition-colors cursor-pointer shadow-[0_1px_2px_rgba(18,67,36,0.16)] inline-flex items-center justify-center gap-2"
                  >
                    <CameraIcon className="w-4 h-4 opacity-90" />
                    <span>{copy.takePhoto}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    className="w-full h-[44px] rounded-[10px] bg-white hover:bg-[#F8FAF6] active:bg-[#EFF2EC] text-[#1D2520] border border-[#DDE1D8] text-[14px] font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <ImageIcon className="w-4 h-4 text-[#4C574F]" />
                    <span>{copy.chooseGallery}</span>
                  </button>
                </div>

                {/* One-click Demo Leaf Samples */}
                {APP_CONFIG.useMock && (
                  <div className="mt-7 pt-5 border-t border-[#E1E6DA] w-full max-w-[420px]">
                    <p className="text-[12px] font-medium text-[#667168]">
                      {copy.trySampleLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleLoadSample("tomato")}
                        className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#EBF3E8] border border-[#DCE2D5] text-[12px] font-semibold text-[#1E5631] transition-colors cursor-pointer"
                      >
                        {copy.sampleTomato}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLoadSample("potato")}
                        className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#EBF3E8] border border-[#DCE2D5] text-[12px] font-semibold text-[#1E5631] transition-colors cursor-pointer"
                      >
                        {copy.samplePotato}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <div className="relative w-full overflow-hidden rounded-[16px] bg-[#3E5D28] border border-[#DCE2D6] min-h-[340px] sm:min-h-[400px] flex items-center justify-center">
                  <img
                    src={previewUrl}
                    alt="Selected leaf"
                    className="w-full max-h-[440px] object-cover"
                  />
                  <ViewfinderCorners />

                  {/* AI Scan Sweep Overlay while analyzing */}
                  {loading && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#124324]/20 pointer-events-none"
                    >
                      <div className="absolute left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#8CC650] to-transparent shadow-[0_0_14px_2px_rgba(140,198,80,0.9)] animate-[scanSweep_1.4s_ease-in-out_infinite]" />
                    </div>
                  )}
                </div>

                {/* Stacked Full-Width Action Buttons matching screenshot */}
                <div className="mt-4 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="w-full h-[46px] rounded-[10px] bg-[#22673A] hover:bg-[#1B552F] active:bg-[#164526] disabled:opacity-70 text-white text-[14px] font-semibold transition-colors cursor-pointer shadow-[0_1px_2px_rgba(18,67,36,0.16)] inline-flex items-center justify-center gap-2"
                  >
                    {loading && <SpinnerIcon className="w-4 h-4" />}
                    <span>{loading ? copy.analyzingBtn : copy.analyzeBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={loading}
                    className="w-full h-[46px] rounded-[10px] bg-white hover:bg-[#F7F9F5] active:bg-[#EFF2EC] disabled:opacity-60 text-[#18201B] border border-[#DCE1D6] text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    {copy.changePhoto}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-[10px] bg-[#FDF1EE] border border-[#E7B8AF] px-3.5 py-2.5 text-[12.5px] font-medium text-[#A33D2E]"
              >
                <AlertCircleIcon className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </section>

          {/* Right Column (5 cols): Diagnosis Report + Guidance & Info Stack */}
          <div className="lg:col-span-5 space-y-5">
            {/* Active Analyzing Skeleton */}
            {loading && (
              <section
                aria-busy="true"
                className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)] animate-[fadeSlideUp_0.2s_ease-out]"
              >
                <div className="flex items-center gap-2.5 text-[#1D5931]">
                  <SpinnerIcon className="w-4 h-4" />
                  <h2 className="text-[15.5px] font-bold">
                    {copy.analyzingBtn}
                  </h2>
                </div>
                <p className="mt-2 text-[13px] text-[#5F6861]">
                  {copy.analyzingHint}
                </p>
                <div className="mt-4 space-y-2.5 animate-pulse">
                  <div className="h-3.5 w-2/3 rounded bg-[#EAEFE6]" />
                  <div className="h-3 w-full rounded bg-[#F1F4EE]" />
                  <div className="h-3 w-5/6 rounded bg-[#F1F4EE]" />
                </div>
              </section>
            )}

            {/* Active Diagnosis Result Card */}
            {!loading && result && (
              <DiagnosisResultCard
                result={result}
                onScanAnother={handleReset}
                onOpenFullReport={
                  lastScanId
                    ? () => onNavigate(`/advice/${lastScanId}`)
                    : undefined
                }
              />
            )}

            {/* Card 1: Reliable Result Tips */}
            <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
              <h2 className="text-[15.5px] font-bold text-[#18201B] mb-4">
                {copy.tipsTitle}
              </h2>

              <ul className="space-y-3">
                {copy.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#22673A]"
                    />
                    <span className="text-[13.5px] leading-[1.55] text-[#4C574F]">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Card 2: 3-Step Workflow */}
            <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
              <h2 className="text-[15.5px] font-bold text-[#18201B] mb-4">
                {copy.howItWorksTitle}
              </h2>
              <ol className="space-y-3.5">
                {copy.steps.map((step) => (
                  <li key={step.num} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-[8px] bg-[#EAF2E6] text-[#1D5A32] text-[12px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                      {step.num}
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#1D2520]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5F6861]">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Card 3: Recent Scans (if any) OR Supported Crops */}
            {recentScans.length > 0 ? (
              <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
                <div className="flex items-center justify-between mb-3.5">
                  <h2 className="text-[15.5px] font-bold text-[#18201B]">
                    {copy.recentScansTitle}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate("/history")}
                    className="text-[12.5px] font-semibold text-[#22673A] hover:text-[#164A28] cursor-pointer"
                  >
                    {copy.viewAllHistory} →
                  </button>
                </div>

                <div className="space-y-2.5">
                  {recentScans.map((item) => {
                    const detail = item.details?.[lang] || item.details?.en || {};
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate(`/advice/${item.id}`)}
                        className="w-full flex items-center gap-3 p-2.5 rounded-[12px] bg-[#F7F9F5] hover:bg-[#EFF3EB] border border-[#EAEFE6] text-left transition-colors cursor-pointer"
                      >
                        {item.thumbnail ? (
                          <img
                            src={item.thumbnail}
                            alt={detail.disease_name}
                            className="w-11 h-11 rounded-[8px] object-cover border border-[#E2E6DD] shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-[8px] bg-[#E6F1E8] shrink-0" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-[13.5px] font-semibold text-[#18201B] truncate">
                            {detail.disease_name}
                          </p>
                          <p className="text-[11.5px] text-[#667168] inline-flex items-center gap-1">
                            <span>{detail.crop}</span>
                            <span>·</span>
                            <ClockIcon className="w-3 h-3" />
                            <span>
                              {new Date(item.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </p>
                        </div>
                        <span className="rounded-full bg-[#E6F2E9] text-[#1A5630] px-2.5 py-0.5 text-[11.5px] font-bold shrink-0">
                          {item.confidence}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : (
              <section className="bg-white rounded-[20px] border border-[#E6E9E1] p-6 shadow-[0_1px_3px_rgba(16,32,20,0.04)]">
                <h2 className="text-[15.5px] font-bold text-[#18201B] mb-3.5">
                  {copy.supportedCropsTitle}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {copy.cropsList.map((crop) => (
                    <span
                      key={crop}
                      className="px-3 py-1 rounded-full bg-[#F3F6EF] border border-[#E3E8DC] text-[12.5px] font-medium text-[#37453B]"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
