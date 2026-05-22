import { FSOS } from "@/lib/fso-data";
import { useFso } from "@/lib/fso-context";
import { useI18n } from "@/lib/i18n";
import { ChevronDown } from "lucide-react";

export function FsoSelector() {
  const { fso, setFsoByName } = useFso();
  const { t } = useI18n();
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {t("selectFso")}
      </span>
      <div className="relative">
        <select
          value={fso.name}
          onChange={(e) => setFsoByName(e.target.value)}
          className="w-full appearance-none rounded-xl border border-border bg-card px-4 py-3 pr-9 text-sm font-semibold text-foreground shadow-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        >
          {FSOS.map((f) => (
            <option key={f.name} value={f.name}>{f.name}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </div>
    </label>
  );
}
