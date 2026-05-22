import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { Home, Trophy, Store, Target, Menu } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import itcLogo from "@/assets/itc-logo.png";

function Header() {
  const { lang, setLang } = useI18n();
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={itcLogo} alt="ITC Limited" className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <div className="text-sm font-bold text-foreground">FSO Sahyog</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Sales Pulse</div>
          </div>
        </Link>
        <div className="flex items-center gap-1 rounded-full border border-border bg-card p-0.5 text-[11px] font-medium shadow-card">
          <button
            onClick={() => setLang("en")}
            className={`rounded-full px-2.5 py-1 transition ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >EN</button>
          <button
            onClick={() => setLang("hi")}
            className={`rounded-full px-2.5 py-1 transition ${lang === "hi" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >हिं</button>
        </div>
      </div>
    </header>
  );
}

function BottomNav() {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const items = [
    { to: "/", icon: Home, label: t("home") },
    { to: "/leaderboard", icon: Trophy, label: t("leaderboard") },
    { to: "/market-working", icon: Store, label: t("market") },
    { to: "/competition", icon: Target, label: t("competition") },
    { to: "/more", icon: Menu, label: t("more") },
  ] as const;
  return (
    <nav className="sticky bottom-0 z-40 border-t border-border/60 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto grid max-w-md grid-cols-5 px-1 py-1.5">
        {items.map(({ to, icon: Icon, label }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-[10px] font-medium transition ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? "scale-110" : ""} transition`} strokeWidth={active ? 2.4 : 1.8} />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function AppLayout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background">
      <Header />
      <main className="flex-1 pb-4">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
