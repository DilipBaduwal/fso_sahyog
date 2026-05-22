import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Lang = "en" | "hi";

const dict = {
  en: {
    home: "Home", leaderboard: "Leaderboard", market: "Market", competition: "Competition",
    training: "Training", performance: "My Performance", catalogue: "Catalogue", more: "More",
    ntdAchievement: "NTD Achievement", achievement: "Achievement", rank: "Final Rank",
    quickActions: "Quick Actions", marketWorking: "Market Working", competitionCoverage: "Competition Coverage",
    myPerformance: "My Performance", productCatalogue: "Product Catalogue",
    trainingOfficer: "Training Officer", callNow: "Call", whatsapp: "WhatsApp",
    selectFso: "Select FSO", ntd: "NTD", ulc: "ULC", testScore: "Test Score", workingDays: "Working Days",
    dspm: "DSPM Achievement", dspmSub: "Total DS achievement till date", finalScore: "Final Weighted Score",
    uploadPhoto: "Upload DS Market Photo", onTime: "On Time", lateUpload: "Late Upload",
    uploadedAt: "Uploaded at", noUpload: "No photo uploaded yet",
    competitor: "Competitor Company", outlet: "Outlet/Shop", ds: "DS", notes: "Notes",
    uploadCompetitor: "Upload Competitor Photo", submit: "Submit",
    viewCatalogue: "View Full Catalogue", upcoming: "Upcoming Training Module",
    weighted: "weighted score", target: "Target",
    category: "Category", compBills: "Competitor Bills", compPosm: "Competitor POSM", compWd: "Competitor WD Schemes",
  },
  hi: {
    home: "होम", leaderboard: "लीडरबोर्ड", market: "मार्केट", competition: "प्रतिस्पर्धा",
    training: "ट्रेनिंग", performance: "मेरा प्रदर्शन", catalogue: "कैटलॉग", more: "अधिक",
    ntdAchievement: "NTD उपलब्धि", achievement: "उपलब्धि", rank: "अंतिम रैंक",
    quickActions: "त्वरित कार्य", marketWorking: "मार्केट वर्किंग", competitionCoverage: "प्रतिस्पर्धा कवरेज",
    myPerformance: "मेरा प्रदर्शन", productCatalogue: "प्रोडक्ट कैटलॉग",
    trainingOfficer: "ट्रेनिंग ऑफिसर", callNow: "कॉल करें", whatsapp: "व्हाट्सएप",
    selectFso: "FSO चुनें", ntd: "NTD", ulc: "ULC", testScore: "टेस्ट स्कोर", workingDays: "कार्य दिवस",
    dspm: "DSPM उपलब्धि", dspmSub: "आज तक की कुल DS उपलब्धि", finalScore: "अंतिम भारित स्कोर",
    uploadPhoto: "DS मार्केट फोटो अपलोड करें", onTime: "समय पर", lateUpload: "देर से अपलोड",
    uploadedAt: "अपलोड समय", noUpload: "अभी तक कोई फोटो अपलोड नहीं",
    competitor: "प्रतिस्पर्धी कंपनी", outlet: "आउटलेट/दुकान", ds: "DS", notes: "टिप्पणी",
    uploadCompetitor: "प्रतिस्पर्धी फोटो अपलोड करें", submit: "जमा करें",
    viewCatalogue: "पूरा कैटलॉग देखें", upcoming: "आगामी ट्रेनिंग मॉड्यूल",
    weighted: "भारित स्कोर", target: "लक्ष्य",
    category: "श्रेणी", compBills: "प्रतिस्पर्धी बिल", compPosm: "प्रतिस्पर्धी POSM", compWd: "प्रतिस्पर्धी WD स्कीम",
  },
} as const;

type Key = keyof typeof dict.en;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "en", setLang: () => {}, t: (k) => k,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("fso_lang") as Lang)) || "en";
    setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("fso_lang", l);
  };
  const t = (k: Key) => dict[lang][k] ?? dict.en[k];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
