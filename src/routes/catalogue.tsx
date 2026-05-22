import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/catalogue")({
  head: () => ({
    meta: [
      { title: "Catalogue — ITC FSO Sahyog" },
      { name: "description", content: "ITC WD Lite product catalogue." },
    ],
  }),
  component: CataloguePage,
});

const PDF = "/wd-lite-catalogue.pdf";

function CataloguePage() {
  const { t } = useI18n();
  return (
    <div className="space-y-4 px-4 pt-4">
      <header>
        <h1 className="text-2xl font-black text-foreground">{t("productCatalogue")}</h1>
        <p className="text-xs text-muted-foreground">WD Lite Catalogue · swipe to browse</p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <object data={PDF} type="application/pdf" className="block h-[70vh] w-full">
          <iframe
            src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(typeof window !== "undefined" ? window.location.origin + PDF : PDF)}`}
            title="WD Lite Catalogue"
            className="h-[70vh] w-full"
          />
        </object>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={PDF}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2.5 text-sm font-bold text-primary-foreground shadow-card"
        >
          <ExternalLink className="h-4 w-4" /> Open
        </a>
        <a
          href={PDF}
          download
          className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm font-semibold text-secondary-foreground"
        >
          <Download className="h-4 w-4" /> Download
        </a>
      </div>
    </div>
  );
}
