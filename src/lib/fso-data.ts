// Datasets sourced from uploaded masters (May'26 refresh):
//   FSO_SAHYOG_-_performance_master_1.csv
//   FSO_SAHYOG_-_leaderboard_master_1.csv
//   FSO_SAHYOG_-_DS_MASTER_1.csv
//   FSO_SAHYOG_-_IDO_Adherance_1.csv
//   FSO_SAHYOG_-_NTD_split.csv
//   FSO_SAHYOG_-_ULC_Split.csv
//   FSO_SAHYOG_-_sku_inventory.csv

export type FSOMetrics = {
  name: string;
  ntdAchieved: number;
  ntdTarget: number;
  ulcAchieved: number;
  ulcTarget: number;
  testScore: number;
  testTotal: number;
  workingDays: number;
  workingTarget: number;
  dspmAchievement: number;
  finalScore: number;
  rank: number;
  idoAdherence: number; // %
  ds: string[];
};

export type SplitRow = { market: string; target: number; achieved: number };

// LEADERBOARD_MASTER
const LEADERBOARD: Record<string, { score: number; rank: number }> = {
  "FSO-Manikant Choudhary": { score: 54.31, rank: 1 },
  "Shashi Kumar": { score: 52.22, rank: 2 },
  "Bachchu Kumar": { score: 49.55, rank: 3 },
  "Sangram Singh": { score: 49.49, rank: 4 },
  "Bikash Kumar Roy": { score: 46.56, rank: 5 },
  "Mayank Kumar": { score: 44.45, rank: 6 },
  "FSO-Shiv Prakash": { score: 43.87, rank: 7 },
  "FSO-Shiv Mahto": { score: 39.25, rank: 8 },
  "Prakash Nath Chowdhary": { score: 35.05, rank: 9 },
};

// PERFORMANCE_MASTER (May'26)
const PERFORMANCE: Record<
  string,
  { ntdT: number; ntdA: number; ulcT: number; ulcA: number; gate: number; wd: number; testT: number; testA: number }
> = {
  "Bachchu Kumar": { ntdT: 50, ntdA: 19.62, ulcT: 59, ulcA: 29, gate: 24, wd: 14, testT: 20, testA: 13 },
  "Bikash Kumar Roy": { ntdT: 55, ntdA: 25.94, ulcT: 40, ulcA: 18, gate: 24, wd: 11, testT: 20, testA: 12 },
  "FSO-Manikant Choudhary": { ntdT: 86, ntdA: 46.67, ulcT: 54, ulcA: 30, gate: 24, wd: 15, testT: 20, testA: 9 },
  "FSO-Shiv Mahto": { ntdT: 62, ntdA: 24.08, ulcT: 50, ulcA: 14, gate: 24, wd: 11, testT: 20, testA: 7 },
  "FSO-Shiv Prakash": { ntdT: 40, ntdA: 16.94, ulcT: 33, ulcA: 12, gate: 24, wd: 12, testT: 20, testA: 11 },
  "Mayank Kumar": { ntdT: 65, ntdA: 31.14, ulcT: 72, ulcA: 36, gate: 24, wd: 10, testT: 20, testA: 10 },
  "Prakash Nath Chowdhary": { ntdT: 50, ntdA: 17.2, ulcT: 61, ulcA: 23, gate: 24, wd: 5, testT: 20, testA: 10 },
  "Sangram Singh": { ntdT: 67, ntdA: 33.83, ulcT: 85, ulcA: 41, gate: 24, wd: 10, testT: 20, testA: 15 },
  "Shashi Kumar": { ntdT: 66.5, ntdA: 31.44, ulcT: 79, ulcA: 48, gate: 24, wd: 14, testT: 20, testA: 10 },
};

// IDO Adherence
const IDO: Record<string, number> = {
  "Bachchu Kumar": 100,
  "Bikash Kumar Roy": 100,
  "FSO-Manikant Choudhary": 100,
  "FSO-Shiv Mahto": 100,
  "FSO-Shiv Prakash": 100,
  "Mayank Kumar": 97,
  "Prakash Nath Chowdhary": 100,
  "Sangram Singh": 98,
  "Shashi Kumar": 100,
};

// DS_MASTER (alias to leaderboard keys)
const DS_ALIAS: Record<string, string> = {
  "Manikant Choudhary": "FSO-Manikant Choudhary",
  "Shiv Mahto": "FSO-Shiv Mahto",
  "Shiv Prakash": "FSO-Shiv Prakash",
};

const DS_RAW: Array<[string, string]> = [
  ["Bachchu Kumar", "MOKAMEH (NAGAR PARISHAD)"],
  ["Sangram Singh", "GOH"],
  ["Bikash Kumar Roy", "JOGABANI (NP)"],
  ["Mayank Kumar", "BERO"],
  ["Bikash Kumar Roy", "BAHADURGANJ (NP)"],
  ["Manikant Choudhary", "RAMNAGAR (NP)"],
  ["Mayank Kumar", "ISRI (CT)"],
  ["Mayank Kumar", "PATRATU"],
  ["Mayank Kumar", "SILLI"],
  ["Shiv Mahto", "BARAULI (NP)"],
  ["Shiv Mahto", "BARHARIA"],
  ["Shiv Mahto", "Jalalpur"],
  ["Manikant Choudhary", "Kotwa"],
  ["Shiv Prakash", "Kamtaul"],
  ["Sangram Singh", "MADANPUR"],
  ["Prakash Nath Chowdhary", "BEHEA (NP)"],
  ["Manikant Choudhary", "CHANPATIA (NP)"],
  ["Mayank Kumar", "Manoharpur"],
  ["Sangram Singh", "Deo"],
  ["Shiv Mahto", "NAYA GANW"],
  ["Prakash Nath Chowdhary", "Ramgarh"],
  ["Sangram Singh", "Akbarpur"],
  ["Sangram Singh", "TILAUTHU"],
  ["Prakash Nath Chowdhary", "Barhampur"],
  ["Prakash Nath Chowdhary", "Dhansoi"],
  ["Bikash Kumar Roy", "BHIMNAGAR"],
  ["Shashi Kumar", "Guraru"],
  ["Shiv Prakash", "Riga"],
  ["Shashi Kumar", "Bolakpur, Hulasganj, Jehanabad"],
  ["Shashi Kumar", "MAKHDUMPUR (NP)"],
  ["Shashi Kumar", "ISLAMPUR (NP)"],
  ["Prakash Nath Chowdhary", "PIRO (NP)"],
  ["Shiv Prakash", "SAHAR"],
  ["Manikant Choudhary", "ARERAJ (NP)"],
  ["Prakash Nath Chowdhary", "KOILWAR (NP)"],
  ["Shiv Prakash", "Madehpur, Madhubani"],
  ["Sangram Singh", "Barun"],
  ["Shashi Kumar", "FATEHPUR"],
  ["Bachchu Kumar", "SIKANDRA"],
  ["Bachchu Kumar", "SURAJPUR"],
  ["Bachchu Kumar", "MOHINUDDIN NAGAR"],
  ["Bikash Kumar Roy", "BHAWANIPUR"],
  ["Mayank Kumar", "PALOJORI"],
  ["Shiv Mahto", "KESARIA (NP)"],
  ["Manikant Choudhary", "NAUTAN DUBE"],
  ["Mayank Kumar", "GOMOH (CT)"],
  ["Mayank Kumar", "Sisai"],
];

const DS_BY_FSO: Record<string, string[]> = {};
for (const [raw, ds] of DS_RAW) {
  const key = DS_ALIAS[raw] ?? raw;
  (DS_BY_FSO[key] ||= []).push(ds);
}

// NTD split (per market)
export const NTD_SPLIT: Record<string, SplitRow[]> = {
  "Bachchu Kumar": [
    { market: "MOHINUDDIN NAGAR", target: 10, achieved: 5.25 },
    { market: "MOKAMEH (NAGAR PARISHAD)", target: 10, achieved: 3.85 },
    { market: "SIKANDRA", target: 15, achieved: 4 },
    { market: "SURAJPUR", target: 15, achieved: 6.52 },
  ],
  "Bikash Kumar Roy": [
    { market: "BAHADURGANJ (NP)", target: 20, achieved: 12.84 },
    { market: "BHAWANIPUR", target: 10, achieved: 4.8 },
    { market: "BHIMNAGAR", target: 12, achieved: 4.4 },
    { market: "JOGABANI (NP)", target: 13, achieved: 3.9 },
  ],
  "FSO-Manikant Choudhary": [
    { market: "ARERAJ (NP)", target: 15, achieved: 7.08 },
    { market: "CHANPATIA (NP)", target: 18, achieved: 8.24 },
    { market: "Kotwa", target: 20, achieved: 9.91 },
    { market: "NAUTAN DUBE", target: 10, achieved: 5.53 },
    { market: "RAMNAGAR (NP)", target: 23, achieved: 15.92 },
  ],
  "FSO-Shiv Mahto": [
    { market: "BARAULI (NP)", target: 14, achieved: 4.45 },
    { market: "BARHARIA", target: 13, achieved: 6.62 },
    { market: "Jalalpur", target: 10, achieved: 2.67 },
    { market: "KESARIA (NP)", target: 10, achieved: 3.66 },
    { market: "NAYA GANW", target: 15, achieved: 6.68 },
  ],
  "FSO-Shiv Prakash": [
    { market: "Kamtaul", target: 10, achieved: 3.72 },
    { market: "Madehpur, Madhubani", target: 15, achieved: 8.81 },
    { market: "Riga", target: 0, achieved: 0 },
    { market: "SAHAR", target: 15, achieved: 4.41 },
  ],
  "Mayank Kumar": [
    { market: "BERO", target: 10, achieved: 5.77 },
    { market: "GOMOH (CT)", target: 0, achieved: 0 },
    { market: "ISRI (CT)", target: 10, achieved: 3.28 },
    { market: "Manoharpur", target: 12, achieved: 6.42 },
    { market: "PALOJORI", target: 10, achieved: 9.37 },
    { market: "PATRATU", target: 10, achieved: 1.82 },
    { market: "SILLI", target: 13, achieved: 4.48 },
    { market: "Sisai", target: 0, achieved: 0 },
  ],
  "Prakash Nath Chowdhary": [
    { market: "Barhampur", target: 10, achieved: 2.66 },
    { market: "BEHEA (NP)", target: 10, achieved: 2.22 },
    { market: "Dhansoi", target: 10, achieved: 2.59 },
    { market: "KOILWAR (NP)", target: 0, achieved: 0 },
    { market: "PIRO (NP)", target: 10, achieved: 5.09 },
    { market: "Ramgarh", target: 10, achieved: 4.64 },
  ],
  "Sangram Singh": [
    { market: "Akbarpur", target: 10, achieved: 5.05 },
    { market: "Barun", target: 10, achieved: 4.94 },
    { market: "Deo", target: 15, achieved: 7.9 },
    { market: "GOH", target: 10, achieved: 4.72 },
    { market: "MADANPUR", target: 12, achieved: 7.53 },
    { market: "TILAUTHU", target: 10, achieved: 3.7 },
  ],
  "Shashi Kumar": [
    { market: "Bolakpur, Hulasganj, Jehanabad", target: 10, achieved: 2.75 },
    { market: "FATEHPUR", target: 16, achieved: 9.42 },
    { market: "Guraru", target: 18, achieved: 10.04 },
    { market: "ISLAMPUR (NP)", target: 10, achieved: 4.69 },
    { market: "MAKHDUMPUR (NP)", target: 12.5, achieved: 4.54 },
  ],
};

// ULC split (per market)
export const ULC_SPLIT: Record<string, SplitRow[]> = {
  "Bachchu Kumar": [
    { market: "MOHINUDDIN NAGAR", target: 14, achieved: 4 },
    { market: "MOKAMEH (NAGAR PARISHAD)", target: 14, achieved: 9 },
    { market: "SIKANDRA", target: 15, achieved: 6 },
    { market: "SURAJPUR", target: 16, achieved: 9 },
  ],
  "Bikash Kumar Roy": [
    { market: "BAHADURGANJ (NP)", target: 10, achieved: 6 },
    { market: "BHAWANIPUR", target: 10, achieved: 3 },
    { market: "BHIMNAGAR", target: 10, achieved: 4 },
    { market: "JOGABANI (NP)", target: 10, achieved: 5 },
  ],
  "FSO-Manikant Choudhary": [
    { market: "ARERAJ (NP)", target: 14, achieved: 6 },
    { market: "CHANPATIA (NP)", target: 10, achieved: 8 },
    { market: "Kotwa", target: 10, achieved: 4 },
    { market: "NAUTAN DUBE", target: 10, achieved: 4 },
    { market: "RAMNAGAR (NP)", target: 10, achieved: 7 },
  ],
  "FSO-Shiv Mahto": [
    { market: "BARAULI (NP)", target: 10, achieved: 3 },
    { market: "BARHARIA", target: 10, achieved: 3 },
    { market: "Jalalpur", target: 10, achieved: 1 },
    { market: "KESARIA (NP)", target: 10, achieved: 2 },
    { market: "NAYA GANW", target: 10, achieved: 5 },
  ],
  "FSO-Shiv Prakash": [
    { market: "Kamtaul", target: 13, achieved: 6 },
    { market: "Madehpur, Madhubani", target: 10, achieved: 4 },
    { market: "Riga", target: 0, achieved: 0 },
    { market: "SAHAR", target: 10, achieved: 2 },
  ],
  "Mayank Kumar": [
    { market: "BERO", target: 10, achieved: 7 },
    { market: "GOMOH (CT)", target: 0, achieved: 0 },
    { market: "ISRI (CT)", target: 10, achieved: 4 },
    { market: "Manoharpur", target: 17, achieved: 11 },
    { market: "PALOJORI", target: 13, achieved: 7 },
    { market: "PATRATU", target: 12, achieved: 3 },
    { market: "SILLI", target: 10, achieved: 4 },
    { market: "Sisai", target: 0, achieved: 0 },
  ],
  "Prakash Nath Chowdhary": [
    { market: "Barhampur", target: 14, achieved: 5 },
    { market: "BEHEA (NP)", target: 10, achieved: 1 },
    { market: "Dhansoi", target: 10, achieved: 4 },
    { market: "KOILWAR (NP)", target: 0, achieved: 0 },
    { market: "PIRO (NP)", target: 10, achieved: 5 },
    { market: "Ramgarh", target: 17, achieved: 9 },
  ],
  "Sangram Singh": [
    { market: "Akbarpur", target: 14, achieved: 9 },
    { market: "Barun", target: 14, achieved: 6 },
    { market: "Deo", target: 13, achieved: 7 },
    { market: "GOH", target: 13, achieved: 5 },
    { market: "MADANPUR", target: 16, achieved: 7 },
    { market: "TILAUTHU", target: 15, achieved: 8 },
  ],
  "Shashi Kumar": [
    { market: "Bolakpur, Hulasganj, Jehanabad", target: 10, achieved: 6 },
    { market: "FATEHPUR", target: 16, achieved: 11 },
    { market: "Guraru", target: 17, achieved: 14 },
    { market: "ISLAMPUR (NP)", target: 17, achieved: 6 },
    { market: "MAKHDUMPUR (NP)", target: 19, achieved: 11 },
  ],
};

// Stock inventory (lakhs)
export type StockRow = { fso: string; market: string; value: number };
export const STOCK_INVENTORY: StockRow[] = [
  { fso: "Bachchu Kumar", market: "MOKAMEH (NAGAR PARISHAD)", value: 2.38 },
  { fso: "Bachchu Kumar", market: "SURAJPUR", value: 4.73 },
  { fso: "Bachchu Kumar", market: "SIKANDRA", value: 4.73 },
  { fso: "Bachchu Kumar", market: "MOHINUDDIN NAGAR", value: 3.84 },
  { fso: "Bikash Kumar Roy", market: "JOGABANI (NP)", value: 0.81 },
  { fso: "Bikash Kumar Roy", market: "BAHADURGANJ (NP)", value: 4.46 },
  { fso: "Bikash Kumar Roy", market: "BHIMNAGAR", value: 2.68 },
  { fso: "Bikash Kumar Roy", market: "BHAWANIPUR", value: 2.1 },
  { fso: "FSO-Manikant Choudhary", market: "RAMNAGAR (NP)", value: 6.1 },
  { fso: "FSO-Manikant Choudhary", market: "Kotwa", value: 2.24 },
  { fso: "FSO-Manikant Choudhary", market: "CHANPATIA (NP)", value: 2.2 },
  { fso: "FSO-Manikant Choudhary", market: "ARERAJ (NP)", value: 5.74 },
  { fso: "FSO-Manikant Choudhary", market: "NAUTAN DUBE", value: 1.51 },
  { fso: "FSO-Shiv Mahto", market: "BARAULI (NP)", value: 4.23 },
  { fso: "FSO-Shiv Mahto", market: "BARHARIA", value: 5.62 },
  { fso: "FSO-Shiv Mahto", market: "Jalalpur", value: 1.69 },
  { fso: "FSO-Shiv Mahto", market: "NAYA GANW", value: 6.51 },
  { fso: "FSO-Shiv Mahto", market: "KESARIA (NP)", value: 4.37 },
  { fso: "FSO-Shiv Prakash", market: "Kamtaul", value: 1.49 },
  { fso: "FSO-Shiv Prakash", market: "Riga", value: 0.11 },
  { fso: "FSO-Shiv Prakash", market: "SAHAR", value: 3.25 },
  { fso: "FSO-Shiv Prakash", market: "Madehpur, Madhubani", value: 6.75 },
  { fso: "Mayank Kumar", market: "BERO", value: 2.66 },
  { fso: "Mayank Kumar", market: "ISRI (CT)", value: 3.63 },
  { fso: "Mayank Kumar", market: "PATRATU", value: 2.22 },
  { fso: "Mayank Kumar", market: "SILLI", value: 5.42 },
  { fso: "Mayank Kumar", market: "Manoharpur", value: 2.2 },
  { fso: "Mayank Kumar", market: "PALOJORI", value: 2.57 },
  { fso: "Mayank Kumar", market: "Sisai", value: 4.34 },
  { fso: "Prakash Nath Chowdhary", market: "BEHEA (NP)", value: 2.12 },
  { fso: "Prakash Nath Chowdhary", market: "Ramgarh", value: 2.2 },
  { fso: "Prakash Nath Chowdhary", market: "Barhampur", value: 3.53 },
  { fso: "Prakash Nath Chowdhary", market: "Dhansoi", value: 1.12 },
  { fso: "Prakash Nath Chowdhary", market: "PIRO (NP)", value: 4.76 },
  { fso: "Sangram Singh", market: "GOH", value: 4.78 },
  { fso: "Sangram Singh", market: "MADANPUR", value: 2.42 },
  { fso: "Sangram Singh", market: "Deo", value: 6.26 },
  { fso: "Sangram Singh", market: "Akbarpur", value: 2.86 },
  { fso: "Sangram Singh", market: "TILAUTHU", value: 1.43 },
  { fso: "Sangram Singh", market: "Barun", value: 4.34 },
  { fso: "Shashi Kumar", market: "Guraru", value: 6.12 },
  { fso: "Shashi Kumar", market: "Bolakpur, Hulasganj, Jehanabad", value: 1.32 },
  { fso: "Shashi Kumar", market: "MAKHDUMPUR (NP)", value: 4.13 },
  { fso: "Shashi Kumar", market: "ISLAMPUR (NP)", value: 3.34 },
  { fso: "Shashi Kumar", market: "FATEHPUR", value: 8.14 },
];

export const FSOS: FSOMetrics[] = Object.keys(LEADERBOARD).map((name) => {
  const p = PERFORMANCE[name];
  const l = LEADERBOARD[name];
  const dspm = p ? Math.round((p.ulcA / p.ulcT) * 100) : 0;
  return {
    name,
    ntdTarget: p?.ntdT ?? 0,
    ntdAchieved: p?.ntdA ?? 0,
    ulcTarget: p?.ulcT ?? 0,
    ulcAchieved: p?.ulcA ?? 0,
    testTotal: p?.testT ?? 20,
    testScore: p?.testA ?? 0,
    workingTarget: p?.gate ?? 24,
    workingDays: p?.wd ?? 0,
    dspmAchievement: dspm,
    finalScore: l.score,
    rank: l.rank,
    idoAdherence: IDO[name] ?? 0,
    ds: DS_BY_FSO[name] ?? [],
  };
});

export const DEFAULT_FSO: FSOMetrics = FSOS.find((f) => f.name === "Bachchu Kumar") ?? FSOS[0];
