import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ANDROID_APPS, RUSTORE_ICON, TELEGRAM_PROJECTS, type Project, type ProjectPlatform } from "../data";
import { useLanguage, useProjectDescription } from "../i18n/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";
import { TelegramSocialLinks } from "./TelegramSection";

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function assetUrl(src: string) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/)/i.test(src)) return src;
  return `/${src.replace(/^\.\//, "")}`;
}

function platformLabel(platform: ProjectPlatform, t: ReturnType<typeof useLanguage>["t"]) {
  if (platform === "bot") return t.telegram.platforms.bot;
  if (platform === "android") return t.apps.platform;
  return t.telegram.platforms.channel;
}

function ProjectDetail({ project }: { project: Project }) {
  const { t } = useLanguage();
  const description = useProjectDescription(project.id);
  const isApp = project.platform === "android";
  const iconSrc = assetUrl(project.iconUrl ?? project.images[0]);
  const screenshots = (isApp ? project.images : project.images.slice(project.iconUrl ? 0 : 1)).map(assetUrl);

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-12 md:pt-20 md:pb-16">
      <div className="flex items-center justify-between gap-3 mb-8 sm:mb-10">
        <Link
          to={isApp ? "/#apps" : "/#telegram"}
          className="inline-flex items-center gap-2 min-w-0 text-[10px] sm:text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span className="truncate">{isApp ? t.apps.title : t.telegram.title}</span>
        </Link>
        <div className="flex items-center gap-3 shrink-0 md:hidden">
          <Link
            to="/#top"
            className="text-[11px] uppercase tracking-[0.22em] text-white/70 hover:text-orange-400 transition-colors"
          >
            {t.header.home}
          </Link>
          <LanguageToggle />
        </div>
      </div>

      <article className="rounded-2xl glass-card p-5 sm:p-8 md:p-10">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-5 sm:gap-8">
          <div
            className={`w-28 h-28 sm:w-32 sm:h-32 overflow-hidden border-2 border-white/10 shadow-xl shrink-0 ${
              isApp ? "rounded-2xl" : "rounded-full"
            }`}
          >
            <img src={iconSrc} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <div className="min-w-0 flex-1 flex flex-col items-center sm:items-start">
            <span className="text-[10px] uppercase tracking-widest text-white/40">
              {platformLabel(project.platform, t)}
            </span>
            <h1 className="text-3xl sm:text-4xl tracking-tighter mt-2 text-white">{project.title}</h1>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed mt-4 max-w-2xl">
              {description}
            </p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-pill text-[10px] sm:text-xs uppercase tracking-widest text-white/80 transition-colors ${
                isApp ? "hover:text-orange-400 hover:border-orange-400/70" : "hover:text-sky-400 hover:border-sky-400/70"
              }`}
            >
              {isApp ? (
                <img src={assetUrl(RUSTORE_ICON)} alt="" className="w-4 h-4 shrink-0 object-contain rounded-[5px]" />
              ) : (
                <TelegramIcon className="w-4 h-4 shrink-0" />
              )}
              {isApp ? t.apps.openRustore : t.telegram.open}
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            {project.socialLinks && project.socialLinks.length > 0 && (
              <TelegramSocialLinks
                links={project.socialLinks}
                className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2"
              />
            )}
          </div>
        </div>

        {screenshots.length > 0 && (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {screenshots.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className={`w-full rounded-xl border border-white/10 ${
                  isApp ? "max-h-[560px] object-contain object-top bg-black/30" : "object-cover"
                }`}
              />
            ))}
          </div>
        )}
      </article>
    </div>
  );
}

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = [...TELEGRAM_PROJECTS, ...ANDROID_APPS].find((item) => item.id === projectId);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return <ProjectDetail project={project} />;
}
