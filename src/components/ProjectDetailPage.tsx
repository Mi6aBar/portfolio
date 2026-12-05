import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ANDROID_APPS, RUSTORE_ICON, type Project } from "../data";
import { useLanguage, useProjectDetail } from "../i18n/LanguageContext";
import { ImageMarquee } from "./ImageMarquee";
import { LanguageToggle } from "./LanguageToggle";

function assetUrl(src: string) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/)/i.test(src)) return src;
  return `/${src.replace(/^\.\//, "")}`;
}

function isSupportLine(line: string) {
  return /NAV ASSISTANT|SEA APPS|Поддержка и ссылки|Get support and explore other projects/i.test(line);
}

function parseFeatureDetail(detail: string) {
  const blocks = detail
    .trim()
    .split(/\n{2,}/)
    .map((block) =>
      block
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0 && !isSupportLine(line)),
    )
    .filter((lines) => lines.length > 0);

  const [introLines, ...sectionBlocks] = blocks;
  return {
    intro: (introLines ?? []).join(" "),
    sections: sectionBlocks.map((lines) => ({
      title: lines[0],
      items: lines.slice(1),
    })),
  };
}

function NaviProDetail({ detail }: { detail: string }) {
  const { intro, sections } = parseFeatureDetail(detail);

  return (
    <div className="mt-6 sm:mt-8 text-left">
      {intro ? (
        <p className="text-sm sm:text-base text-white/70 leading-relaxed">{intro}</p>
      ) : null}
      {sections.map((section) => (
        <section key={section.title} className="mt-6">
          <h2 className="text-base sm:text-lg font-semibold tracking-tight text-white">
            {section.title}
          </h2>
          {section.items.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-white/55">
              {section.items.map((item) => (
                <li key={item} className="text-sm sm:text-base text-white/70 leading-relaxed pl-1">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  const { t } = useLanguage();
  const detail = useProjectDetail(project.id);
  const iconSrc = assetUrl(project.iconUrl ?? project.images[0]);
  const screenshots = project.images.map(assetUrl);

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-12 md:pt-20 md:pb-16">
      <div className="flex items-center justify-between gap-3 mb-8 sm:mb-10">
        <Link
          to="/#apps"
          className="inline-flex items-center gap-2 min-w-0 text-[10px] sm:text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span className="truncate">{t.apps.title}</span>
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
          <div className="w-28 h-28 sm:w-32 sm:h-32 overflow-hidden border-2 border-white/10 shadow-xl shrink-0 rounded-2xl">
            <img src={iconSrc} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <div className="min-w-0 flex-1 flex flex-col items-center sm:items-start">
            <span className="text-[10px] uppercase tracking-widest text-white/40">{t.apps.platform}</span>
            <h1 className="text-3xl sm:text-4xl tracking-tighter mt-2 text-white">{project.title}</h1>

            {project.downloadUrl ? (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-white/70 hover:text-orange-400 transition-colors border-b border-white/20 pb-1 hover:border-current"
              >
                {t.apps.downloadTelegram}
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            ) : null}

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-pill text-[10px] sm:text-xs uppercase tracking-widest text-white/80 transition-colors hover:text-orange-400 hover:border-orange-400/70"
              >
                <img src={assetUrl(RUSTORE_ICON)} alt="" className="w-4 h-4 shrink-0 object-contain rounded-[5px]" />
                {t.apps.openRustore}
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            ) : null}
          </div>
        </div>

        {detail && project.id === "navipro" ? (
          <NaviProDetail detail={detail} />
        ) : detail ? (
          <p className="text-sm sm:text-base text-white/70 leading-relaxed mt-6 sm:mt-8 whitespace-pre-wrap text-left">
            {detail}
          </p>
        ) : null}

        {screenshots.length > 0 && (
          <div className="mt-8 sm:mt-10">
            <ImageMarquee
              images={screenshots}
              direction="left"
              title={project.title}
              aspect={project.imageAspect ?? "portrait"}
              imageAspects={project.imageAspects}
            />
          </div>
        )}
      </article>
    </div>
  );
}

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = ANDROID_APPS.find((item) => item.id === projectId);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return <ProjectDetail project={project} />;
}
