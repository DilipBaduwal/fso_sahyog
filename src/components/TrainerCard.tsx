import trainerImg from "@/assets/trainer-shivendar.jpg";
import { Phone, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function TrainerCard() {
  const { t } = useI18n();
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
      <div className="relative flex items-center gap-3">
        <img
          src={trainerImg}
          alt="Shivendar Kumar — Training Officer"
          className="h-16 w-16 rounded-2xl object-cover ring-2 ring-primary/20"
        />
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">
            {t("trainingOfficer")}
          </div>
          <div className="truncate text-base font-bold text-foreground">Shivendar Kumar</div>
          <div className="text-xs text-muted-foreground">+91 97080 97949</div>
        </div>
      </div>
      <div className="relative mt-3 grid grid-cols-2 gap-2">
        <a
          href="https://wa.me/919708097949"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-success px-3 py-2.5 text-xs font-semibold text-success-foreground shadow-card active:scale-95"
        >
          <MessageCircle className="h-4 w-4" /> {t("whatsapp")}
        </a>
        <a
          href="tel:9708097949"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground shadow-card active:scale-95"
        >
          <Phone className="h-4 w-4" /> {t("callNow")}
        </a>
      </div>
    </div>
  );
}
