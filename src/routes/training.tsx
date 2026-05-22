import { createFileRoute } from "@tanstack/react-router";
import { TrainerCard } from "@/components/TrainerCard";
import { useI18n } from "@/lib/i18n";
import { PlayCircle } from "lucide-react";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training — ITC FSO Sahyog" },
      { name: "description", content: "DS Aarambh and FSO training modules." },
    ],
  }),
  component: TrainingPage,
});

const YT_ID = (url: string) => {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([^&?#]+)/);
  return m ? m[1] : "";
};

const MODULES: { title: string; tag: string; url: string }[] = [
  { title: "DS Aarambh – Module 1", tag: "DS Aarambh", url: "https://www.youtube.com/watch?v=KQL166hznAQ" },
  { title: "DS Aarambh – Module 2", tag: "DS Aarambh", url: "https://www.youtube.com/watch?v=uH8NiizTi5U" },
  { title: "DS Aarambh – Module 3", tag: "DS Aarambh", url: "https://www.youtube.com/watch?v=Yq2JDC41fks" },
  { title: "DS Aarambh – Module 4", tag: "DS Aarambh", url: "https://www.youtube.com/watch?v=XtP9SWiiBhs" },
  { title: "FSO PM Understanding", tag: "FSO", url: "https://www.youtube.com/watch?v=l0rUcMOg59A" },
  { title: "Lite DSPM Understanding", tag: "FSO", url: "https://youtu.be/IvRB4IavIoM" },
];

function TrainingPage() {
  const { t } = useI18n();
  return (
    <div className="space-y-4 px-4 pt-4">
      <header>
        <h1 className="text-2xl font-black text-foreground">{t("training")}</h1>
        <p className="text-xs text-muted-foreground">Trainer: Shivendar Kumar</p>
      </header>

      <TrainerCard />

      <div className="grid grid-cols-1 gap-3">
        {MODULES.map((m) => {
          const id = YT_ID(m.url);
          return (
            <div key={m.title} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${id}`}
                  title={m.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-foreground">{m.title}</div>
                  <div className="text-[11px] text-muted-foreground">{m.tag}</div>
                </div>
                <a
                  href={m.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-card"
                >
                  <PlayCircle className="h-4 w-4" /> Open
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
