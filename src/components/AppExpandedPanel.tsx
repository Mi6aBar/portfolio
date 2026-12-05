import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Project, RUSTORE_ICON, projectPath } from "../data";
import { useLanguage, useProjectDescription } from "../i18n/LanguageContext";
import { ImageMarquee } from "./ImageMarquee";
import { TelegramIcon } from "./TelegramSection";

interface AppExpandedPanelProps {
  project: Project;
  index: number;
  onCollapse?: () => void;
  linkIcon?: string;
  linkLabel?: string;
}

const linkHoverColors = [
  "hover:text-orange-500",
  "hover:text-blue-400",
  "hover:text-rose-500",
  "hover:text-emerald-500",
  "hover:text-purple-500",
  "hover:text-amber-400",
];

export function AppExpandedPanel({
  project,
  index,
  onCollapse,
  linkIcon = RUSTORE_ICON,
  linkLabel,
}: AppExpandedPanelProps) {
  const { t } = useLanguage();
  const description = useProjectDescription(project.id);
  const direction = index % 2 === 0 ? "left" : "right";
  const linkHover = linkHoverColors[index % linkHoverColors.length];
  const iconSrc = project.iconUrl ?? project.images[0];
  const actionLabel = linkLabel ?? t.apps.openRustore;
  const detailPath = project.platform === "android" ? projectPath(project.id) : null;

  return (
    <div className="rounded-2xl glass-card glass-card-hover p-4 sm:p-6 w-full">
      <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6">
        <div className="flex gap-4 items-start shrink-0 lg:w-[240px] lg:flex-col lg:gap-3">
          {detailPath ? (
            <Link to={detailPath} className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-white/10 shrink-0">
              <img
                src={iconSrc}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </Link>
          ) : (
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-white/10 shrink-0">
              <img
                src={iconSrc}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            {detailPath ? (
              <Link to={detailPath} className="inline-block text-lg sm:text-xl tracking-tighter mb-2 text-white hover:text-orange-400 transition-colors">
                {project.title.toUpperCase()}
              </Link>
            ) : (
              <h3 className="text-lg sm:text-xl tracking-tighter mb-2 text-white">
                {project.title.toUpperCase()}
              </h3>
            )}
            <p className="text-xs sm:text-sm text-white/65 leading-snug mb-4">{description}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {project.downloadUrl ? (
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-widest text-white/70 hover:text-sky-400 transition-colors border-b border-white/20 pb-0.5 hover:border-current"
                >
                  <TelegramIcon className="w-4 h-4 shrink-0" />
                  <span>{t.apps.downloadTelegram}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : null}
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-widest text-white/70 ${linkHover} transition-colors border-b border-white/20 pb-0.5 hover:border-current`}
                >
                  <img
                    src={linkIcon}
                    alt=""
                    className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 object-contain rounded-[5px]"
                  />
                  <span>{actionLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : null}
              {detailPath && (
                <Link
                  to={detailPath}
                  className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-widest text-white/70 hover:text-orange-400 transition-colors border-b border-white/20 pb-0.5 hover:border-current"
                >
                  {t.apps.details}
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              )}
              {onCollapse && (
                <button
                  type="button"
                  onClick={onCollapse}
                  className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-white/40 hover:text-white/70 transition-colors"
                >
                  {t.apps.collapse}
                  <ChevronDown className="w-3.5 h-3.5 rotate-180" />
                </button>
              )}
            </div>
          </div>
        </div>

        {project.images.length > 0 && (
          <div className="flex-1 min-w-0 w-full">
            <ImageMarquee
              images={project.images}
              direction={direction}
              index={index}
              title={project.title}
              aspect={project.imageAspect ?? "portrait"}
              imageAspects={project.imageAspects}
            />
          </div>
        )}
      </div>
    </div>
  );
}
