import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

/** Views already counted before this Abacus key existed. */
const VIEW_BASE = 638;
const COUNTER_URL = "https://abacus.jasoncameron.dev/hit/mishabar-portfolio/total";

export function PageViews() {
  const { locale, t } = useLanguage();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(COUNTER_URL, { keepalive: true });
        if (!response.ok) return;

        const data = (await response.json()) as { value?: number };
        if (typeof data.value === "number" && Number.isFinite(data.value)) {
          setViews(Math.max(VIEW_BASE, VIEW_BASE + data.value));
        }
      } catch {
        // Counter is optional — fail silently.
      }
    };

    void load();
  }, []);

  const formatted =
    views === null ? "—" : views.toLocaleString(locale === "ru" ? "ru-RU" : "en-US");

  return (
    <p className="shrink-0 text-[10px] text-white/25 tracking-widest uppercase">
      {t.footer.pageViews}: {formatted}
    </p>
  );
}
