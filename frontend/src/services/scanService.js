import { APP_CONFIG } from "../config/env";

const SEEDED_FLAG_KEY = "agriscan_history_seeded_v2";

const MOCK_DIAGNOSES = [
  {
    status: "success",
    outcome: "diseased",
    disease_code: "Tomato___Early_blight",
    confidence: 94.3,
    severity: "moderate",
    details: {
      en: {
        crop: "Tomato",
        disease_name: "Early blight",
        symptoms: [
          "Brown spots with ring-like patterns on older leaves.",
          "Yellowing around the spots, then leaves dry and fall.",
        ],
        organic_remedy: [
          "Remove and dispose of infected lower leaves immediately to slow spread.",
          "Spray diluted Neem oil or copper-based organic fungicide every 7 days.",
        ],
        chemical_treatment: [
          "Apply protective fungicides containing Mancozeb or Chlorothalonil per label dosage.",
          "Spray early morning or late afternoon and observe pre-harvest intervals.",
        ],
        prevention: [
          "Water at the base of plants rather than overhead to keep leaves dry.",
          "Space plants well for airflow and rotate away from tomato or potato crops next season.",
        ],
      },
      si: {
        crop: "තක්කාලි",
        disease_name: "මුල් අංගමාරය",
        symptoms: [
          "පැරණි පත්‍රවල වළලු ආකාරයේ රටා සහිත දුඹුරු පැහැති ලප ඇති වීම.",
          "ලප වටා කහ පැහැ ගැන්වී පසුව පත්‍ර වියළී හැලී යාම.",
        ],
        organic_remedy: [
          "රෝගය පැතිරීම අවම කිරීමට ආසාදිත පහළ පත්‍ර වහාම ඉවත් කර විනාශ කරන්න.",
          "දින 7 කට වරක් කොහොඹ තෙල් (Neem oil) හෝ තඹ අඩංගු කාබනික දිලීර නාශකයක් ඉසින්න.",
        ],
        chemical_treatment: [
          "ලේබලයේ නිර්දේශිත මාත්‍රාවට අනුව Mancozeb හෝ Chlorothalonil අඩංගු දිලීර නාශකයක් යොදන්න.",
          "උදෑසන හෝ සවස් කාලයේ ඉසින්න; අස්වැන්න නෙළීමට පෙර කාල සීමාව පිළිපදින්න.",
        ],
        prevention: [
          "පත්‍ර තෙමීම වළක්වා ගැනීමට පැළයේ මුලට පමණක් ජලය දමන්න.",
          "හොඳ වාතාශ්‍රයක් සඳහා පැළ අතර පරතරය තබා ඊළඟ කන්නයේ භෝග මාරුව අනුගමනය කරන්න.",
        ],
      },
    },
  },
  {
    status: "success",
    outcome: "diseased",
    disease_code: "Potato___Late_blight",
    confidence: 96.7,
    severity: "high",
    details: {
      en: {
        crop: "Potato",
        disease_name: "Late blight",
        symptoms: [
          "Water-soaked dark green to purplish-black blotches on leaf edges.",
          "Rapid spread during cool, humid weather with pale mold beneath leaves.",
        ],
        organic_remedy: [
          "Prune and destroy affected foliage immediately away from the field.",
          "Apply certified copper hydroxide organic spray early in the morning.",
        ],
        chemical_treatment: [
          "Use systemic fungicides such as Metalaxyl-M + Mancozeb or Cymoxanil.",
          "Follow local agricultural extension officer recommendations for repeat intervals.",
        ],
        prevention: [
          "Plant certified disease-free seed tubers and ensure strong ridge drainage.",
          "Avoid late-evening overhead irrigation that leaves foliage wet overnight.",
        ],
      },
      si: {
        crop: "අර්තාපල්",
        disease_name: "පසු අංගමාරය",
        symptoms: [
          "පත්‍ර දාරවල තෙතමනය සහිත තද කොළ හෝ කළු-දුඹුරු පැහැති ලප ඇති වීම.",
          "තෙත් කාලගුණයේදී වේගයෙන් පැතිරී පත්‍ර යටි පැත්තේ සුදු පැහැති දිලීර වර්ධනය වීම.",
        ],
        organic_remedy: [
          "ආසාදිත පත්‍ර වහාම කපා වගා බිමෙන් පිටතට ගෙන ගොස් විනාශ කරන්න.",
          "උදෑසන කාලයේ තඹ අඩංගු කාබනික දිලීර නාශකයක් ඉසින්න.",
        ],
        chemical_treatment: [
          "Metalaxyl-M + Mancozeb හෝ Cymoxanil අඩංගු දිලීර නාශකයක් භාවිතා කරන්න.",
          "නැවත ඉසින කාල පරතරය සඳහා කෘෂිකර්ම උපදේශකගේ උපදෙස් අනුගමනය කරන්න.",
        ],
        prevention: [
          "රෝග රහිත බීජ අල සිටුවන්න සහ ජල වහනය හොඳින් සකස් කරන්න.",
          "රාත්‍රියේ පත්‍ර තෙතමනය රැඳෙන සේ සවස් කාලයේ ජලය දැමීමෙන් වළකින්න.",
        ],
      },
    },
  },
];

export const DEMO_HISTORY_SEED = [
  {
    id: "demo-scan-1",
    userEmail: "demo@agriscan.lk",
    ...MOCK_DIAGNOSES[0],
    createdAt: "2026-12-17T09:21:00",
    thumbnail: null,
  },
  {
    id: "demo-scan-2",
    userEmail: "demo@agriscan.lk",
    status: "success",
    outcome: "healthy",
    disease_code: "Apple___healthy",
    confidence: 90.4,
    createdAt: "2026-12-17T08:06:00",
    thumbnail: null,
    details: {
      en: {
        crop: "Apple",
        disease_name: "Healthy",
        symptoms: [
          "No signs of fungal spots, blight, yellowing, or insect damage detected.",
          "Leaf color, surface texture, and vein structure appear strong and uniform.",
        ],
        organic_remedy: [
          "No treatment required right now.",
          "Continue regular compost mulching and balanced organic nutrition.",
        ],
        chemical_treatment: [
          "No chemical sprays are needed.",
          "Avoid unnecessary fungicide applications to protect pollinators and soil health.",
        ],
        prevention: [
          "Maintain open canopy airflow with seasonal pruning.",
          "Water at the root zone and inspect undersides of leaves weekly.",
        ],
      },
      si: {
        crop: "ඇපල්",
        disease_name: "නිරෝගී පත්‍රයකි",
        symptoms: [
          "දිලීර ලප, අංගමාරය, කහ පැහැ ගැන්වීම් හෝ පළිබෝධ හානි කිසිවක් නොමැත.",
          "පත්‍රයේ වර්ණය සහ ව්‍යුහය නිරෝගීව පවතී.",
        ],
        organic_remedy: [
          "දැනට ප්‍රතිකාර අවශ්‍ය නොවේ.",
          "සාමාන්‍ය කාබනික පොහොර සහ ජල සැපයුම දිගටම පවත්වා ගන්න.",
        ],
        chemical_treatment: [
          "රසායනික දිලීර නාශක අවශ්‍ය නොවේ.",
          "හිතකර කෘමීන් ආරක්ෂා කිරීමට අනවශ්‍ය රසායනික ඉසීමෙන් වළකින්න.",
        ],
        prevention: [
          "නිසි කප්පාදු කිරීමෙන් හොඳ වාතාශ්‍රය පවත්වා ගන්න.",
          "මුල් ප්‍රදේශයට ජලය දමා සතියකට වරක් පත්‍ර පරීක්ෂා කරන්න.",
        ],
      },
    },
  },
  {
    id: "demo-scan-3",
    userEmail: "demo@agriscan.lk",
    status: "low_confidence",
    outcome: "unclear",
    disease_code: "Unclear",
    confidence: 61.0,
    createdAt: "2026-12-16T22:45:00",
    thumbnail: null,
    details: {
      en: {
        crop: "Unclear photo",
        disease_name: "Unclear photo",
        symptoms: [
          "The photo could not be diagnosed reliably due to low lighting, blur, or background clutter.",
        ],
        organic_remedy: [],
        chemical_treatment: [],
        prevention: [],
      },
      si: {
        crop: "අපැහැදිලි ඡායාරූපය",
        disease_name: "අපැහැදිලි ඡායාරූපය",
        symptoms: [
          "අඩු ආලෝකය, බොඳවීම හෝ පසුබිම වැඩි වීම නිසා මෙම ඡායාරූපය නිවැරදිව හඳුනාගත නොහැකි විය.",
        ],
        organic_remedy: [],
        chemical_treatment: [],
        prevention: [],
      },
    },
  },
  {
    id: "demo-scan-4",
    userEmail: "demo@agriscan.lk",
    ...MOCK_DIAGNOSES[1],
    createdAt: "2026-12-15T18:40:00",
    thumbnail: null,
  },
  {
    id: "demo-scan-5",
    userEmail: "demo@agriscan.lk",
    status: "success",
    outcome: "diseased",
    disease_code: "Grape___Black_rot",
    confidence: 87.4,
    createdAt: "2026-12-14T07:12:00",
    thumbnail: null,
    details: {
      en: {
        crop: "Grape",
        disease_name: "Black rot",
        symptoms: [
          "Reddish-brown circular leaf spots edged with a dark border.",
          "Tiny black fungal specks visible inside the older tan spots.",
        ],
        organic_remedy: [
          "Remove infected leaves and shriveled fruit clusters from the vine.",
          "Apply sulfur or copper-based organic protectant sprays as directed.",
        ],
        chemical_treatment: [
          "Apply protective fungicides containing Mancozeb, Captan, or Myclobutanil before rain.",
          "Follow recommended spray intervals during active shoot growth.",
        ],
        prevention: [
          "Prune vines to open the canopy to morning sunlight and breeze.",
          "Clear fallen leaves and pruned canes from beneath vines after harvest.",
        ],
      },
      si: {
        crop: "මිදි",
        disease_name: "කළු කුණුවීම",
        symptoms: [
          "තද දාරයක් සහිත රතු-දුඹුරු වෘත්තාකාර ලප පත්‍ර මත ඇති වීම.",
          "පැරණි ලප ඇතුළත කුඩා කළු පැහැති දිලීර තිත් දැකිය හැකි වීම.",
        ],
        organic_remedy: [
          "ආසාදිත පත්‍ර සහ වියළි ගෙඩි පොකුරු ඉවත් කර විනාශ කරන්න.",
          "සල්ෆර් හෝ තඹ අඩංගු කාබනික දිලීර නාශකයක් නිර්දේශිත පරිදි යොදන්න.",
        ],
        chemical_treatment: [
          "වර්ෂාවට පෙර Mancozeb, Captan හෝ Myclobutanil අඩංගු ආරක්ෂිත දිලීර නාශකයක් යොදන්න.",
          "පත්‍ර වර්ධනය වන කාලයේදී නිර්දේශිත කාල පරතරයන් පිළිපදින්න.",
        ],
        prevention: [
          "උදෑසන හිරු එළිය සහ සුළං හොඳින් ලැබෙන සේ වැල් කප්පාදු කරන්න.",
          "අස්වැන්නෙන් පසු වැටුණු පත්‍ර සහ කප්පාදු කළ අතු ඉවත් කර පිරිසිදුව තබන්න.",
        ],
      },
    },
  },
];

/**
 * Normalizes a guidance field into an array of bullet strings, whether
 * the backend returns a plain string or an array of points.
 */
export function toBulletList(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * Generates a lightweight compressed JPEG data URL thumbnail so scan history
 * persists safely in localStorage without hitting quota limits.
 */
export function createThumbnailDataUrl(file, maxDimension = 220) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.onerror = () => resolve(null);
      img.src = event.target.result;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

export async function analyzeLeafImage(file) {
  if (APP_CONFIG.useMock) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const idx = file.name.toLowerCase().includes("potato") ? 1 : 0;
    return { ok: true, data: MOCK_DIAGNOSES[idx] };
  }

  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${APP_CONFIG.apiBaseUrl}/predict`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      return { ok: false, errorCode: "serverFailed" };
    }

    const data = await response.json();
    if (data.status === "low_confidence") {
      return { ok: false, message: data.message };
    }

    return { ok: true, data };
  } catch {
    return { ok: false, errorCode: "serverFailed" };
  }
}

export function loadScanHistory(userEmail) {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKeys.history);
    let all = raw ? JSON.parse(raw) : [];

    // Seed or upgrade demo scans once so History reflects the structured bullet format
    if (APP_CONFIG.useMock && !localStorage.getItem(SEEDED_FLAG_KEY)) {
      const userScans = all.filter((item) => !item.id?.startsWith("demo-scan-"));
      all = [...userScans, ...DEMO_HISTORY_SEED];
      localStorage.setItem(APP_CONFIG.storageKeys.history, JSON.stringify(all));
      localStorage.setItem(SEEDED_FLAG_KEY, "1");
    }

    if (!userEmail) return all;
    return all.filter(
      (entry) =>
        !entry.userEmail ||
        entry.userEmail.toLowerCase() === userEmail.toLowerCase()
    );
  } catch {
    return APP_CONFIG.useMock ? DEMO_HISTORY_SEED : [];
  }
}

export function saveScanEntry(entry) {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKeys.history);
    const existing = raw ? JSON.parse(raw) : [];
    const updated = [entry, ...existing].slice(0, 30);
    localStorage.setItem(
      APP_CONFIG.storageKeys.history,
      JSON.stringify(updated)
    );
    return updated;
  } catch {
    return [entry];
  }
}

export function deleteScanEntry(id) {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKeys.history);
    const existing = raw ? JSON.parse(raw) : [];
    const updated = existing.filter((item) => item.id !== id);
    localStorage.setItem(
      APP_CONFIG.storageKeys.history,
      JSON.stringify(updated)
    );
    return updated;
  } catch {
    return [];
  }
}

export function clearUserScanHistory(userEmail) {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKeys.history);
    const existing = raw ? JSON.parse(raw) : [];
    const remaining = userEmail
      ? existing.filter(
          (item) =>
            item.userEmail &&
            item.userEmail.toLowerCase() !== userEmail.toLowerCase()
        )
      : [];
    localStorage.setItem(
      APP_CONFIG.storageKeys.history,
      JSON.stringify(remaining)
    );
    localStorage.setItem(SEEDED_FLAG_KEY, "1");
    return remaining;
  } catch {
    return [];
  }
}
