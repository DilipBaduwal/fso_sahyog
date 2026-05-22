import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FsoSelector } from "@/components/FsoSelector";
import { useFso } from "@/lib/fso-context";
import { useI18n } from "@/lib/i18n";
import { Camera, CheckCircle2, AlertTriangle, ImageIcon } from "lucide-react";

export const Route = createFileRoute("/market-working")({
  head: () => ({
    meta: [
      { title: "Market Working — ITC FSO Sahyog" },
      { name: "description", content: "Upload one DS market working photo per distributor." },
    ],
  }),
  component: MarketWorkingPage,
});

type Upload = { image: string; timestamp: number };
type Store = Record<string, Upload>;

const KEY = "fso_market_uploads_v1";
function loadStore(): Store {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
function saveStore(s: Store) { localStorage.setItem(KEY, JSON.stringify(s)); }
const keyFor = (fso: string, ds: string) => `${fso}::${ds}::${new Date().toISOString().slice(0, 10)}`;

function DsCard({ ds }: { ds: string }) {
  const { fso } = useFso();
  const { t } = useI18n();
  const camRef = useRef<HTMLInputElement>(null);
  const galRef = useRef<HTMLInputElement>(null);
  const [store, setStore] = useState<Store>({});
  useEffect(() => setStore(loadStore()), []);

  const k = keyFor(fso.name, ds);
  const upload = store[k];
  const onTime = upload ? new Date(upload.timestamp).getHours() < 10 : false;

  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const next: Store = { ...store, [k]: { image: reader.result as string, timestamp: Date.now() } };
      saveStore(next);
      setStore(next);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-gradient-card shadow-card">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">DS</div>
          <div className="text-base font-bold text-foreground">{ds}</div>
        </div>
        {upload && (
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${
            onTime ? "bg-success/15 text-success" : "bg-warning/20 text-warning-foreground"
          }`}>
            {onTime ? <CheckCircle2 className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
            {onTime ? t("onTime") : t("lateUpload")}
          </span>
        )}
      </div>

      {upload ? (
        <div className="px-4 pb-4">
          <img src={upload.image} alt={`${ds} market`} className="w-full rounded-xl object-cover" />
          <div className="mt-2 text-[11px] text-muted-foreground">
            {t("uploadedAt")}: {new Date(upload.timestamp).toLocaleString()}
          </div>
        </div>
      ) : (
        <div className="px-4 pb-4 text-[11px] text-muted-foreground">{t("noUpload")}</div>
      )}

      <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handle} />
      <input ref={galRef} type="file" accept="image/*" className="hidden" onChange={handle} />
      <div className="grid grid-cols-2 border-t border-border">
        <button
          onClick={() => camRef.current?.click()}
          className="flex items-center justify-center gap-2 bg-primary px-4 py-3 text-sm font-bold text-primary-foreground active:bg-primary-dark"
        >
          <Camera className="h-4 w-4" /> Camera
        </button>
        <button
          onClick={() => galRef.current?.click()}
          className="flex items-center justify-center gap-2 border-l border-border bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground active:opacity-80"
        >
          <ImageIcon className="h-4 w-4" /> Gallery
        </button>
      </div>
    </div>
  );
}

function MarketWorkingPage() {
  const { fso } = useFso();
  const { t } = useI18n();
  return (
    <div className="space-y-4 px-4 pt-4">
      <header>
        <h1 className="text-2xl font-black text-foreground">{t("marketWorking")}</h1>
        <p className="text-xs text-muted-foreground">Upload one photo per DS. Before 10 AM = On Time.</p>
      </header>

      <FsoSelector />

      <div className="space-y-3">
        {fso.ds.map((ds) => <DsCard key={ds} ds={ds} />)}
      </div>
    </div>
  );
}
