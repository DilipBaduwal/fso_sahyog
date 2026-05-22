import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

import {
  Trophy,
  Store,
  Target,
  GraduationCap,
  BarChart3,
  BookOpen,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import { useI18n } from "@/lib/i18n";

import { ScorePie } from "@/components/ScorePie";
import { TrainerCard } from "@/components/TrainerCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Home — ITC FSO Sahyog",
      },
      {
        name: "description",
        content:
          "Your sales pulse dashboard",
      },
    ],
  }),

  component: HomePage,
});

type PerformanceRow = {
  id: number;

  "Row Labels": string;

  "Sum of NTD Target": number;

  "Sum of NTD Ach May'26": number;

  "Sum of ULC Target": number;

  "Sum of ULC": number;
};

function HomePage() {
  const { t } = useI18n();

  const [allFsos, setAllFsos] =
    useState<PerformanceRow[]>([]);

  const [selectedFso, setSelectedFso] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      setLoading(true);

      const {
        data,
        error,
      } = await supabase
        .from("performance_master")
        .select("*");

      if (error) {
        console.log(
          "SUPABASE ERROR:",
          error
        );

        return;
      }

      console.log(
        "PERFORMANCE DATA:",
        data
      );

      const rows =
        (data as PerformanceRow[]) ||
        [];

      setAllFsos(rows);

      // DEFAULT SELECTED FSO
      if (rows.length > 0) {
        setSelectedFso(
          rows[0]["Row Labels"]
        );
      }
    } catch (err) {
      console.log(
        "PAGE ERROR:",
        err
      );
    } finally {
      setLoading(false);
    }
  }

  // CURRENT FSO
  const currentFso = useMemo(() => {
    return allFsos.find(
      (f) =>
        f["Row Labels"] ===
        selectedFso
    );
  }, [allFsos, selectedFso]);

  // NTD %
  const ntdPct = useMemo(() => {
    if (!currentFso) return 0;

    const target = Number(
      currentFso[
        "Sum of NTD Target"
      ] || 0
    );

    const achieved = Number(
      currentFso[
        "Sum of NTD Ach May'26"
      ] || 0
    );

    if (target === 0) return 0;

    return (
      (achieved / target) * 100
    );
  }, [currentFso]);

  // RANK
  const rank = useMemo(() => {
    const sorted = [...allFsos].sort(
      (a, b) =>
        Number(
          b[
            "Sum of NTD Ach May'26"
          ] || 0
        ) -
        Number(
          a[
            "Sum of NTD Ach May'26"
          ] || 0
        )
    );

    return (
      sorted.findIndex(
        (f) =>
          f["Row Labels"] ===
          selectedFso
      ) + 1
    );
  }, [allFsos, selectedFso]);

  const actions = [
    {
      to: "/leaderboard",
      icon: Trophy,
      label: t("leaderboard"),
      tint:
        "from-amber-500/20 to-amber-500/0",
    },

    {
      to: "/market-working",
      icon: Store,
      label: t("marketWorking"),
      tint:
        "from-primary/20 to-primary-0",
    },

    {
      to: "/competition",
      icon: Target,
      label: t(
        "competitionCoverage"
      ),
      tint:
        "from-rose-500/20 to-rose-500/0",
    },

    {
      to: "/training",
      icon: GraduationCap,
      label: t("training"),
      tint:
        "from-emerald-500/20 to-emerald-500/0",
    },

    {
      to: "/performance",
      icon: BarChart3,
      label: t("myPerformance"),
      tint:
        "from-sky-500/20 to-sky-500/0",
    },

    {
      to: "/catalogue",
      icon: BookOpen,
      label: t("catalogue"),
      tint:
        "from-violet-500/20 to-violet-500/0",
    },
  ] as const;

  if (loading) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-5 px-4 pt-4">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-hero p-5 text-primary-foreground shadow-elevated">
        {/* BLURS */}
        <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          {/* TITLE */}
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-80">
            FSO
          </div>

          {/* DROPDOWN */}
          <select
            value={selectedFso}
            onChange={(e) =>
              setSelectedFso(
                e.target.value
              )
            }
            className="mt-2 w-full appearance-none rounded-2xl bg-white/10 px-4 py-3 text-base font-bold text-white ring-1 ring-white/20 backdrop-blur focus:outline-none"
          >
            {allFsos.map((fso) => (
              <option
                key={fso.id}
                value={
                  fso["Row Labels"]
                }
                className="text-black"
              >
                {
                  fso[
                    "Row Labels"
                  ]
                }
              </option>
            ))}
          </select>

          {/* SCORE AREA */}
          <div className="mt-5 flex items-center gap-5">
            {/* PIE */}
            <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/20 backdrop-blur">
              <ScorePie
                value={ntdPct}
                size={150}
              />
            </div>

            {/* RIGHT SIDE */}
            <div className="flex-1 space-y-3">
              {/* NTD */}
              <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-white">
                  {t(
                    "ntdAchievement"
                  )}
                </div>

                <div className="mt-1 text-2xl font-black text-white">
                  {ntdPct.toFixed(2)}
                  %
                </div>

                <div className="text-[11px] text-white/90">
                  {Number(
                    currentFso?.[
                      "Sum of NTD Ach May'26"
                    ] || 0
                  ).toFixed(2)}
                  {" / "}
                  {Number(
                    currentFso?.[
                      "Sum of NTD Target"
                    ] || 0
                  ).toFixed(2)}
                </div>
              </div>

              {/* RANK */}
              <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-white">
                  FINAL RANK
                </div>

                <div className="mt-1 flex items-baseline gap-1 text-white">
                  <span className="text-3xl font-black">
                    #{rank}
                  </span>

                  <span className="text-sm text-white/90">
                    / {allFsos.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section>
        <h2 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {t("quickActions")}
        </h2>

        <div className="grid grid-cols-3 gap-2.5">
          {actions.map(
            ({
              to,
              icon: Icon,
              label,
              tint,
            }) => (
              <Link
                key={to}
                to={to}
                className="group relative flex aspect-square flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-border bg-gradient-card p-2 text-center shadow-card active:scale-95"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${tint} opacity-60`}
                />

                <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={2.2}
                  />
                </div>

                <div className="relative text-[11px] font-semibold leading-tight text-foreground">
                  {label}
                </div>
              </Link>
            )
          )}
        </div>
      </section>

      <TrainerCard />
    </div>
  );
}