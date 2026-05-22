import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3, BookOpen, GraduationCap, Target, Store, Trophy, Package } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useFso } from "@/lib/fso-context";
import { FsoSelector } from "@/components/FsoSelector";

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "More — ITC FSO Sahyog" },
      { name: "description", content: "Performance, training, catalogue and more." },
    ],
  }),
  component: MorePage,
});

function MorePage() {
  const { t } = useI18n();
  const { fso } = useFso();
  const items = [
    { to: "/performance", icon: BarChart3, label: t("myPerformance") },
    { to: "/training", icon: GraduationCap, label: t("training") },
    { to: "/catalogue", icon: BookOpen, label: t("productCatalogue") },
    { to: "/leaderboard", icon: Trophy, label: t("leaderboard") },
    { to: "/market-working", icon: Store, label: t("marketWorking") },
    { to: "/competition", icon: Target, label: t("competitionCoverage") },
    { to: "/stock-control", icon: Package, label: "📦 Stock Control" },
  ] as const;
  return (
    <div className="space-y-4 px-4 pt-4">
      <header>
        <h1 className="text-2xl font-black text-foreground">{t("more")}</h1>
        <p className="text-xs text-muted-foreground">Active: {fso.name}</p>
      </header>

      <FsoSelector />

      <div className="grid grid-cols-1 gap-2">
        {items.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card active:scale-[0.98]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1 text-sm font-semibold text-foreground">{label}</div>
            <span className="text-muted-foreground">›</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
