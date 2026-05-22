import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

import { useI18n } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/performance")({
  head: () => ({
    meta: [
      { title: "My Performance — ITC FSO Sahyog" },
      {
        name: "description",
        content: "FSO-wise performance metrics.",
      },
    ],
  }),
  component: PerformancePage,
});

type SplitRow = {
  market: string;
  target: number;
  achieved: number;
};

type PerformanceRow = {
  id: number;
  "Row Labels": string;
  "Sum of NTD Target": number;
  "Sum of NTD Ach May'26": number;
  "Sum of ULC Target": number;
  "Sum of ULC": number;
  "Max of Gate Days": number;
  "Max of Working Days": number;
  "Max of Test Score Tgt": number;
  "Max of Test Score Ach": number;
  "Average of IDO Adhere' %": number;
};

type LeaderboardRow = {
  fso_name: string;
  score: number;
};

// CHANGE 1 — strips "FSO-" prefix before comparing names
const norm = (n: string) =>
  n.replace(/^FSO-/i, "").trim().toLowerCase();

function Metric({
  label,
  value,
  sub,
  accent,
  onClick,
  expandable,
  open,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
  onClick?: () => void;
  expandable?: boolean;
  open?: boolean;
}) {
  const Tag: any = onClick ? "button" : "div";

  return (
    <Tag
      onClick={onClick}
      className={`w-full rounded-2xl border border-border p-4 text-left shadow-card transition ${
        accent
          ? "bg-gradient-hero text-primary-foreground"
          : "bg-gradient-card"
      } ${onClick ? "active:scale-[0.98]" : ""}`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`text-[10px] font-bold uppercase tracking-wider ${
            accent ? "opacity-80" : "text-muted-foreground"
          }`}
        >
          {label}
        </div>

        {expandable && (
          <ChevronDown
            className={`h-4 w-4 transition ${
              open ? "rotate-180" : ""
            } ${accent ? "" : "text-muted-foreground"}`}
          />
        )}
      </div>

      <div
        className={`mt-1 text-2xl font-black tracking-tight ${
          accent ? "" : "text-foreground"
        }`}
      >
        {value}
      </div>

      {sub && (
        <div
          className={`mt-0.5 text-[11px] ${
            accent ? "opacity-80" : "text-muted-foreground"
          }`}
        >
          {sub}
        </div>
      )}
    </Tag>
  );
}

function SplitTable({
  rows,
  unit,
}: {
  rows: SplitRow[];
  unit?: string;
}) {
  if (!rows?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-4 text-center text-xs text-muted-foreground">
        No split data available.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <div className="grid grid-cols-12 gap-2 border-b border-border bg-muted/40 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        <div className="col-span-6">Market</div>
        <div className="col-span-3 text-right">Target</div>
        <div className="col-span-3 text-right">Ach.</div>
      </div>

      {rows.map((r) => {
        const pct =
          r.target > 0
            ? Math.round((r.achieved / r.target) * 100)
            : 0;

        return (
          <div
            key={r.market}
            className="grid grid-cols-12 items-center gap-2 border-b border-border px-3 py-2 text-xs last:border-b-0"
          >
            <div className="col-span-6 truncate font-semibold text-foreground">
              {r.market}
            </div>

            <div className="col-span-3 text-right text-muted-foreground">
              {r.target}
              {unit}
            </div>

            <div className="col-span-3 text-right">
              <span className="font-bold text-foreground">
                {r.achieved}
                {unit}
              </span>

              <span className="ml-1 text-[10px] text-primary">
                {pct}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PerformancePage() {
  const { t } = useI18n();

  const [selectedFso, setSelectedFso] = useState("");

  const [rows, setRows] = useState<PerformanceRow[]>([]);
  const [leaderboardRows, setLeaderboardRows] = useState<
    LeaderboardRow[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openNtd, setOpenNtd] = useState(false);
  const [openUlc, setOpenUlc] = useState(false);

  const [ntdSplit, setNtdSplit] = useState<SplitRow[]>([]);
  const [ulcSplit, setUlcSplit] = useState<SplitRow[]>([]);

  // CHANGE 2 — store all ulc rows once, filter client-side
  const [allUlcRows, setAllUlcRows] = useState<any[]>([]);

  // FETCH PERFORMANCE + LEADERBOARD

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      const [
        performanceResponse,
        leaderboardResponse,
        // CHANGE 3 — fetch all ulc_split rows upfront with no filter
        ulcResponse,
      ] = await Promise.all([
        supabase
          .from("performance_master")
          .select("*"),

        supabase
          .from("leaderboard_master")
          .select("fso_name, score"),

        supabase
          .from("ulc_split")
          .select("*"),
      ]);

      const performanceData = performanceResponse.data;
      const performanceError = performanceResponse.error;

      const leaderboardData = leaderboardResponse.data;
      const leaderboardError = leaderboardResponse.error;

      console.log("PERFORMANCE:", performanceData);
      console.log("LEADERBOARD:", leaderboardData);

      if (performanceError) {
        setError(performanceError.message);
        setLoading(false);
        return;
      }

      if (leaderboardError) {
        setError(leaderboardError.message);
        setLoading(false);
        return;
      }

      setRows(performanceData || []);
      setLeaderboardRows(leaderboardData || []);
      setAllUlcRows(ulcResponse.data || []);

      if (performanceData && performanceData.length > 0) {
        setSelectedFso(performanceData[0]["Row Labels"]);
      }

      setLoading(false);
    }

    fetchData();
  }, []);

  // FETCH SPLITS

  useEffect(() => {
    async function fetchSplitData() {
      if (!selectedFso) return;

      // NTD SPLIT — unchanged, works fine

      const { data: ntdData } = await supabase
        .from("ntd_split")
        .select("*")
        .eq("FSO", selectedFso);

      console.log("NTD SPLIT:", ntdData);

      setNtdSplit(
        (ntdData || []).map((item: any) => ({
          market:
            item.market_name ||
            item.market ||
            "Market",

          target: Number(
            item.ntd_target ||
              item.target ||
              0
          ),

          achieved: Number(
            item.ntd_ach ||
              item.achievement ||
              item.achieved ||
              0
          ),
        }))
      );

      // CHANGE 4 — ULC SPLIT: filter client-side using norm()
      // so "FSO-Manikant Choudhary" matches "Manikant Choudhary"

      console.log("ULC ALL ROWS:", allUlcRows);

      const filteredUlc = allUlcRows.filter(
        (row: any) =>
          norm(row.fso_name ?? "") === norm(selectedFso)
      );

      console.log("ULC SPLIT FILTERED:", filteredUlc);

      setUlcSplit(
        filteredUlc.map((item: any) => ({
          market:
            item.market_name ||
            item.market ||
            "Market",

          target: Number(
            item.target ||
              item.ulc_target ||
              0
          ),

          achieved: Number(
            item.achievement ||
              item.ulc_ach ||
              0
          ),
        }))
      );
    }

    fetchSplitData();
  }, [selectedFso, allUlcRows]);

  const fso = useMemo(() => {
    if (!rows.length) return null;

    return (
      rows.find(
        (r) => r["Row Labels"] === selectedFso
      ) || rows[0]
    );
  }, [rows, selectedFso]);

  // FINAL WEIGHTED SCORE

  const finalWeightedScore = useMemo(() => {
    if (!selectedFso) return 0;

    const leaderboardRow = leaderboardRows.find(
      (r) =>
        r.fso_name?.trim().toLowerCase() ===
        selectedFso?.trim().toLowerCase()
    );

    console.log(
      "MATCHED LEADERBOARD ROW:",
      leaderboardRow
    );

    return Number(leaderboardRow?.score || 0);
  }, [leaderboardRows, selectedFso]);

  if (loading) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-500">
        Error: {error}
      </div>
    );
  }

  if (!fso) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        No data found.
      </div>
    );
  }

  const ntdPct =
    fso["Sum of NTD Target"] > 0
      ? Math.round(
          (fso["Sum of NTD Ach May'26"] /
            fso["Sum of NTD Target"]) *
            100
        )
      : 0;

  const ulcPct =
    fso["Sum of ULC Target"] > 0
      ? Math.round(
          (fso["Sum of ULC"] /
            fso["Sum of ULC Target"]) *
            100
        )
      : 0;

  return (
    <div className="space-y-4 px-4 pt-4 pb-10">
      {/* HEADER */}

      <header>
        <h1 className="text-2xl font-black text-foreground">
          {t("myPerformance")}
        </h1>

        <p className="text-xs text-muted-foreground">
          Live metrics by FSO
        </p>
      </header>

      {/* SELECT FSO */}

      <div className="rounded-2xl border border-border bg-card p-3 shadow-card">
        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Select FSO
        </label>

        <div className="relative">
          <select
            value={selectedFso}
            onChange={(e) =>
              setSelectedFso(e.target.value)
            }
            className="w-full appearance-none rounded-xl border border-border bg-background px-4 py-3 pr-10 text-sm font-medium text-foreground outline-none"
          >
            {rows.map((r) => (
              <option
                key={r.id}
                value={r["Row Labels"]}
              >
                {r["Row Labels"]}
              </option>
            ))}
          </select>

          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      {/* METRICS */}

      <div className="grid grid-cols-2 gap-2.5">
        {/* NTD */}

        <Metric
          label={`${t("ntd")} (${ntdPct}%)`}
          value={`₹${fso[
            "Sum of NTD Ach May'26"
          ].toFixed(2)}L`}
          sub={`/ ₹${
            fso["Sum of NTD Target"]
          }L ${t(
            "target"
          )} · tap for split`}
          expandable
          open={openNtd}
          onClick={() =>
            setOpenNtd((v) => !v)
          }
        />

        {/* ULC */}

        <Metric
          label={`${t("ulc")} (${ulcPct}%)`}
          value={`${fso["Sum of ULC"]}`}
          sub={`/ ${
            fso["Sum of ULC Target"]
          } ${t(
            "target"
          )} · tap for split`}
          expandable
          open={openUlc}
          onClick={() =>
            setOpenUlc((v) => !v)
          }
        />

        {/* TEST SCORE */}

        <Metric
          label={t("testScore")}
          value={`${fso["Max of Test Score Ach"]}`}
          sub={`/ ${fso["Max of Test Score Tgt"]}`}
        />

        {/* WORKING DAYS FIXED */}

        <Metric
          label={t("workingDays")}
          value={`${fso["Max of Working Days"]}`}
          sub={`/ ${fso["Max of Gate Days"]}`}
        />

        {/* IDO */}

        <Metric
          label="IDO Adherence"
          value={`${fso["Average of IDO Adhere' %"]}%`}
          sub="Adherence to IDO"
        />

        {/* FINAL SCORE */}

        <Metric
          label="Final Weighted Score"
          value={`${finalWeightedScore.toFixed(
            2
          )}%`}
          accent
        />
      </div>

      {/* NTD SPLIT */}

      {openNtd && (
        <section className="space-y-2">
          <h2 className="px-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            NTD Split (₹L)
          </h2>

          <SplitTable
            rows={ntdSplit}
            unit="L"
          />
        </section>
      )}

      {/* ULC SPLIT */}

      {openUlc && (
        <section className="space-y-2">
          <h2 className="px-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            ULC Split
          </h2>

          <SplitTable rows={ulcSplit} />
        </section>
      )}
    </div>
  );
}