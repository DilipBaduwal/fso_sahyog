import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FsoSelector } from "@/components/FsoSelector";
import { useFso } from "@/lib/fso-context";
import { useI18n } from "@/lib/i18n";
import { Camera, Trash2, Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/competition")({
  head: () => ({
    meta: [
      { title: "Competition Coverage — ITC FSO Sahyog" },
      { name: "description", content: "Capture competitor POSM and billing activity." },
    ],
  }),
  component: CompetitionPage,
});

type Category = "bills" | "posm" | "wd";

type Entry = {
  id: string;
  fso: string;
  ds: string;
  category: Category;
  company: string;
  outlet: string;
  notes: string;
  image: string;
  timestamp: number;
};

const KEY = "fso_competition_v2";
const load = (): Entry[] => {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
};
const save = (e: Entry[]) => localStorage.setItem(KEY, JSON.stringify(e));

function CompetitionPage() {
  const { fso } = useFso();
  const { t } = useI18n();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [company, setCompany] = useState("");
  const [outlet, setOutlet] = useState("");
  const [ds, setDs] = useState(fso.ds[0] ?? "");
  const [notes, setNotes] = useState("");
  const [image, setImage] = useState<string>("");
  const [category, setCategory] = useState<Category>("bills");
  const camRef = useRef<HTMLInputElement>(null);
  const galRef = useRef<HTMLInputElement>(null);

  useEffect(() => setEntries(load()), []);
  useEffect(() => setDs(fso.ds[0] ?? ""), [fso]);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setImage(r.result as string);
    r.readAsDataURL(f);
    e.target.value = "";
  };

  const submit = () => {
    if (!company || !image) return;
    const next: Entry = {
      id: crypto.randomUUID(),
      fso: fso.name, ds, category, company, outlet, notes, image, timestamp: Date.now(),
    };
    const all = [next, ...entries];
    setEntries(all); save(all);
    setCompany(""); setOutlet(""); setNotes(""); setImage("");
  };

  const catLabel = (c: Category) => c === "bills" ? t("compBills") : c === "posm" ? t("compPosm") : t("compWd");

  const remove = (id: string) => {
    const all = entries.filter((e) => e.id !== id);
    setEntries(all); save(all);
  };

  const mine = entries.filter((e) => e.fso === fso.name);

  return (
    <div className="space-y-4 px-4 pt-4">
      <header>
        <h1 className="text-2xl font-black text-foreground">🏪 {t("competitionCoverage")}</h1>
        <p className="text-xs text-muted-foreground">Log competitor POSM & billing.</p>
      </header>

      <FsoSelector />

      <div className="space-y-2.5 rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
        <div>
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{t("category")}</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(["bills", "posm", "wd"] as Category[]).map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-xl px-2 py-2 text-[11px] font-bold transition ${
                  category === c
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "border border-border bg-background text-muted-foreground"
                }`}
              >
                {catLabel(c)}
              </button>
            ))}
          </div>
        </div>
        <input
          value={company} onChange={(e) => setCompany(e.target.value)}
          placeholder={t("competitor")}
          className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
        />
        <input
          value={outlet} onChange={(e) => setOutlet(e.target.value)}
          placeholder={t("outlet")}
          className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
        />
        <select
          value={ds} onChange={(e) => setDs(e.target.value)}
          className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
        >
          {fso.ds.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <textarea
          value={notes} onChange={(e) => setNotes(e.target.value)}
          placeholder={t("notes")} rows={2}
          className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
        />

        <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={onFile} />
        <input ref={galRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
        {image ? (
          <img src={image} alt="preview" className="w-full rounded-xl object-cover" />
        ) : null}
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => camRef.current?.click()}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary px-2 py-2.5 text-xs font-semibold text-secondary-foreground"
          >
            <Camera className="h-4 w-4" /> Camera
          </button>
          <button
            onClick={() => galRef.current?.click()}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary px-2 py-2.5 text-xs font-semibold text-secondary-foreground"
          >
            <ImageIcon className="h-4 w-4" /> Gallery
          </button>
          <button
            onClick={submit}
            disabled={!company || !image}
            className="rounded-xl bg-primary px-2 py-2.5 text-xs font-bold text-primary-foreground shadow-card disabled:opacity-40"
          >
            {t("submit")}
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {mine.map((e) => (
          <div key={e.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="relative">
              <span className="absolute left-2 top-2 rounded-full bg-primary/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-card">
                {catLabel(e.category)}
              </span>
              <img src={e.image} alt={e.company} className="h-40 w-full object-cover" />
            </div>
            <div className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-foreground">{e.company}</div>
                  <div className="truncate text-[11px] text-muted-foreground">{e.outlet} · {e.ds}</div>
                </div>
                <button onClick={() => remove(e.id)} className="text-muted-foreground active:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              {e.notes && <p className="mt-1.5 text-xs text-foreground/80">{e.notes}</p>}
              <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                {new Date(e.timestamp).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
