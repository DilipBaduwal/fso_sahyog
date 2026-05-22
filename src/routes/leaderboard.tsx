import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — ITC FSO Sahyog" },
      { name: "description", content: "FSO ranking by final weighted score." },
    ],
  }),
  component: LeaderboardPage,
});

type LeaderboardRow = {
  fso_name: string;
  score: number;
  rank: number;
};

const MEDAL = ["🥇", "🥈", "🥉"];
const PODIUM_RING = ["ring-[color:var(--gold)]", "ring-[color:var(--silver)]", "ring-[color:var(--bronze)]"];

function LeaderboardPage() {
  const { t } = useI18n();
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLeaderboard() {
      const { data, error } = await supabase
        .from("leaderboard_master")
        .select("fso_name, score, rank")
        .order("rank", { ascending: true });

      if (error) {
        setError(error.message);
      } else {
        setRows(data ?? []);
      }
      setLoading(false);
    }

    fetchLeaderboard();
  }, []);

  if (loading) return <div className="p-6 text-center text-muted-foreground">Loading…</div>;
  if (error)   return <div className="p-6 text-center text-destructive">Error: {error}</div>;

  const top3 = rows.slice(0, 3);
  const rest  = rows.slice(3);

  return (
    <div className="space-y-5 px-4 pt-4">
      <header>
        <h1 className="text-2xl font-black text-foreground">{t("leaderboard")}</h1>
        <p className="text-xs text-muted-foreground">{t("finalScore")}</p>
      </header>

      {/* Podium */}
      <section className="grid grid-cols-3 items-end gap-2">
        {[1, 0, 2].map((idx) => {
          const f = top3[idx];
          if (!f) return <div key={idx} />;
          const heights = ["h-32", "h-40", "h-28"];
          const place = idx;
          return (
            <div key={f.fso_name} className="flex flex-col items-center gap-2">
              <div className="text-2xl">{MEDAL[place]}</div>
              <div className={`flex w-full flex-col items-center justify-end rounded-2xl bg-gradient-card p-3 text-center shadow-card ring-2 ${PODIUM_RING[place]} ${idx === 0 ? heights[1] : idx === 1 ? heights[0] : heights[2]}`}>
                <div className="line-clamp-2 text-[11px] font-bold leading-tight text-foreground">{f.fso_name}</div>
                <div className="mt-2 text-lg font-black text-primary">{f.score.toFixed(2)}%</div>
                <div className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">#{place + 1}</div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Ranked list */}
      <section className="space-y-2">
        {rest.map((f) => (
          <div key={f.fso_name} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-card">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-sm font-black text-secondary-foreground">
              {f.rank}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-foreground">{f.fso_name}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{t("weighted")}</div>
            </div>
            <div className="text-base font-black text-primary">{f.score.toFixed(2)}%</div>
          </div>
        ))}
      </section>
    </div>
  );
}