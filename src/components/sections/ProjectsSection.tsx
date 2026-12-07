import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronDown, Eye } from 'lucide-react';
import { sounds } from '../../utils/audio';
import {
  ADDITIONAL_BUILDS,
  Lang,
  PROJECTS,
  Project,
  UI_COPY
} from '../../data/portfolio';
import { SpotlightSurface } from '../SpotlightSurface';
import {
  BySenseLogo,
  ZoomPetcareLogo,
  BrinLogo,
  NutriMoodLogo,
  CbiLogo,
  CalisfunLogo
} from '../ProjectLogos';

const FILTER_TABS = [
  { id: 'all', label: { en: 'All Projects', id: 'Semua Proyek' } },
  { id: 'energy', label: { en: 'CleanTech', id: 'CleanTech' } },
  { id: 'automation', label: { en: 'Automation', id: 'Otomatisasi' } },
  { id: 'ml', label: { en: 'Machine Learning', id: 'Machine Learning' } },
  { id: 'health', label: { en: 'HealthTech', id: 'HealthTech' } },
  { id: 'edtech', label: { en: 'EdTech', id: 'EdTech' } }
];

const renderProjectLogo = (id: string, isDark: boolean) => {
  switch (id) {
    case 'batari-bysense':
      return <BySenseLogo isDark={isDark} className="w-11 h-11" />;
    case 'zoom-petcare':
      return <ZoomPetcareLogo isDark={isDark} className="w-11 h-11" />;
    case 'brin-autonomous':
      return <BrinLogo isDark={isDark} className="w-11 h-11" />;
    case 'nutrimood-recommender':
      return <NutriMoodLogo isDark={isDark} className="w-11 h-11" />;
    case 'cimahi-battery':
      return <CbiLogo isDark={isDark} className="w-14 h-11" />;
    case 'calisfun-edtech':
      return <CalisfunLogo isDark={isDark} className="w-16 h-11" />;
    default:
      return null;
  }
};

interface ProjectsSectionProps {
  isDark: boolean;
  lang: Lang;
  onSelectImage: (project: Project, index: number) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  isDark,
  lang,
  onSelectImage
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const toggleExpand = (id: string) => {
    sounds.playClick();
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8 scroll-mt-24"
    >
      {/* Top Row Header + Sliding Filter Bar */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5">
        <div className="space-y-1.5 max-w-md min-w-0">
          <h2
            className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-950'
            }`}
          >
            {UI_COPY.projects.heading[lang]}
          </h2>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {UI_COPY.projects.subtitle[lang]}
          </p>
        </div>

        {/* Sliding Spring Filter Tabs (Zero horizontal clipping on desktop/tablet/mobile) */}
        <div
          data-testid="project-filter-bar"
          className={`inline-flex flex-wrap sm:flex-nowrap max-w-full p-1 rounded-2xl sm:rounded-full border self-start xl:self-auto shrink-0 ${
            isDark ? 'bg-[#1A202C] border-slate-700/60' : 'bg-[#E2E8F0] border-slate-300'
          }`}
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playClick();
                  setActiveCategory(tab.id);
                }}
                onMouseEnter={() => sounds.playHover()}
                className={`relative px-3 py-1.5 text-xs font-bold rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 z-10 ${
                  isActive
                    ? 'text-white'
                    : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isDark ? 'bg-[#2563EB]' : 'bg-[#1D4ED8]'
                    }`}
                  />
                )}
                {tab.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* FULL-WIDTH HORIZONTAL CASE STUDY ROWS */}
      <div
        className={`border-t divide-y ${
          isDark
            ? 'border-slate-700/60 divide-slate-800/80'
            : 'border-slate-300/80 divide-slate-300/75'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`divide-y ${
              isDark ? 'divide-slate-800/80' : 'divide-slate-300/75'
            }`}
          >
            {filteredProjects.map((project) => {
              const isExpanded = Boolean(expandedIds[project.id]);
              return (
                <motion.div
                  key={project.id}
                  id={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  className="scroll-mt-24 py-10 sm:py-12"
                >
                  <SpotlightSurface
                    isDark={isDark}
                    enableSound
                    className="px-2 sm:px-4 -mx-2 sm:-mx-4 py-2"
                  >
                    <article className="space-y-6">
                      {/* Row Top Bar: Identity Left + Impact KPI / Store & Live Links Right */}
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                        <div className="flex items-start gap-4 min-w-0">
                          <div className="shrink-0 mt-0.5">{renderProjectLogo(project.id, isDark)}</div>
                          <div className="space-y-1 min-w-0">
                            <div
                              className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold ${
                                isDark ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              <span
                                className={`tabular-nums ${
                                  isDark ? 'text-blue-400' : 'text-blue-700'
                                }`}
                              >
                                {project.number}
                              </span>
                              <span className="opacity-30">/</span>
                              <span className="tabular-nums">{project.timeframe}</span>
                              <span className="opacity-30">/</span>
                              <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>
                                {project.organization}
                              </span>
                            </div>

                            <h3
                              className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                                isDark ? 'text-white' : 'text-slate-950'
                              }`}
                            >
                              {project.title[lang]}
                            </h3>

                            <p
                              className={`text-xs font-semibold ${
                                isDark ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              {project.role[lang]} · {project.categoryLabel[lang]}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
                          <div className="text-left lg:text-right">
                            <div
                              className={`text-xl sm:text-2xl font-black tracking-tight leading-none ${
                                isDark ? 'text-white' : 'text-slate-950'
                              }`}
                            >
                              {project.impactMetric[lang]}
                            </div>
                            <div
                              className={`text-[11.5px] font-medium mt-1 ${
                                isDark ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              {project.impactLabel[lang]}
                            </div>
                          </div>

                          {project.storeLinks && project.storeLinks.length > 0 ? (
                            <div className="flex flex-col items-start lg:items-end gap-1.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {project.storeLinks.map((store) => (
                                  <a
                                    key={store.platform}
                                    href={store.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => sounds.playClick()}
                                    onMouseEnter={() => sounds.playHover()}
                                    className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-bold rounded-full transition-all duration-200 active:scale-[0.96] ${
                                      store.platform === 'Shopee'
                                        ? isDark
                                          ? 'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                                          : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                                        : store.platform === 'Tokopedia'
                                        ? isDark
                                          ? 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                                          : 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                                        : isDark
                                        ? 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25'
                                        : 'bg-rose-100 text-rose-900 hover:bg-rose-200'
                                    }`}
                                    title={`Open ${store.label}`}
                                  >
                                    <span>{store.platform}</span>
                                    <ArrowUpRight className="w-3 h-3 opacity-75" />
                                  </a>
                                ))}
                              </div>
                              <span
                                className={`text-[10.5px] leading-snug max-w-[290px] text-left lg:text-right ${
                                  isDark ? 'text-slate-400' : 'text-slate-500'
                                }`}
                              >
                                {UI_COPY.projects.storeNote[lang]}
                              </span>
                            </div>
                          ) : project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => sounds.playClick()}
                              onMouseEnter={() => sounds.playHover()}
                              className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full transition-colors active:scale-[0.96] whitespace-nowrap ${
                                isDark
                                  ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                                  : 'bg-[#1D4ED8] hover:bg-[#2563EB] text-white'
                              }`}
                            >
                              <span>{UI_COPY.projects.visitLive[lang]}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span className="text-[11px] font-semibold text-slate-400">
                              {lang === 'id'
                                ? 'Prototipe Lokal · Arsip Visual Lengkap di Bawah'
                                : 'Local Build · Full Visual Archive Below'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Concise Summary */}
                      <p
                        className={`text-sm sm:text-base leading-relaxed max-w-4xl ${
                          isDark ? 'text-slate-200' : 'text-slate-800'
                        }`}
                      >
                        {project.summary[lang]}
                      </p>

                      {/* Mini 3-Node Architecture Pipeline Strip */}
                      <div className="flex flex-wrap items-center gap-y-3 gap-x-2 sm:gap-x-4 py-1">
                        {project.pipeline.map((step, sIdx) => (
                          <React.Fragment key={step.node.en}>
                            <div
                              className={`border-l-2 pl-3 py-0.5 ${
                                isDark ? 'border-blue-400/50' : 'border-blue-700/55'
                              }`}
                            >
                              <div
                                className={`text-xs font-extrabold ${
                                  isDark ? 'text-slate-100' : 'text-slate-900'
                                }`}
                              >
                                {step.node[lang]}
                              </div>
                              <div
                                className={`text-[11px] font-medium ${
                                  isDark ? 'text-slate-400' : 'text-slate-500'
                                }`}
                              >
                                {step.sub[lang]}
                              </div>
                            </div>
                            {sIdx < project.pipeline.length - 1 && (
                              <ArrowRight
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isDark ? 'text-slate-600' : 'text-slate-400'
                                }`}
                              />
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Snapshot Preview Strip (Click any item to launch Interactive Horizontal Project Theater) */}
                      {project.images.length > 0 && (
                        <div className="space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span
                              className={`text-xs font-extrabold ${
                                isDark ? 'text-slate-300' : 'text-slate-800'
                              }`}
                            >
                              {project.id === 'zoom-petcare'
                                ? UI_COPY.projects.zoomGalleryTitle[lang]
                                : `${UI_COPY.projects.regularGalleryTitle[lang]} (${project.images.length})`}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {UI_COPY.projects.clickInspect[lang]}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                            {(isExpanded ? project.images : project.images.slice(0, 3)).map(
                              (img, idx) => (
                                <motion.button
                                  type="button"
                                  key={img.url}
                                  initial={{ opacity: 0, y: 14 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true, amount: 0.15 }}
                                  transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                                  onClick={() => {
                                    sounds.playChime(600, 840);
                                    onSelectImage(project, idx);
                                  }}
                                  onMouseEnter={() => sounds.playHover()}
                                  className="group/thumb text-left focus:outline-none space-y-2"
                                >
                                  <div
                                    className={`aspect-[16/10] rounded-xl overflow-hidden relative shadow-md border ${
                                      isDark
                                        ? 'bg-[#1A202C] border-slate-700/60 shadow-black/45'
                                        : 'bg-[#DCE3EC] border-slate-300 shadow-slate-300/35'
                                    }`}
                                  >
                                    <img
                                      src={img.url}
                                      alt={img.title[lang]}
                                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/thumb:scale-[1.04]"
                                      loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-[#0B0F17]/45 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                      <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-bold flex items-center gap-1.5 shadow-md">
                                        <Eye className="w-3.5 h-3.5" />
                                        <span>{lang === 'id' ? 'Lihat' : 'Inspect'}</span>
                                      </span>
                                    </div>
                                  </div>
                                  <p
                                    className={`text-xs font-bold truncate transition-colors ${
                                      isDark
                                        ? 'text-slate-300 group-hover/thumb:text-white'
                                        : 'text-slate-700 group-hover/thumb:text-black'
                                    }`}
                                  >
                                    {img.title[lang]}
                                  </p>
                                </motion.button>
                              )
                            )}
                          </div>
                        </div>
                      )}

                      {/* Expandable Architecture Drawer (0fr -> 1fr smooth grid collapse) */}
                      <div
                        className="grid transition-[grid-template-rows] duration-300 ease-out"
                        style={{ gridTemplateRows: isExpanded ? '1fr' : '0fr' }}
                      >
                        <div className="overflow-hidden min-h-0">
                          <div
                            className={`pt-5 mt-1 border-t space-y-6 ${
                              isDark ? 'border-slate-800/80' : 'border-slate-300/75'
                            }`}
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 text-xs sm:text-sm leading-relaxed">
                              <div>
                                <span
                                  className={`font-extrabold block mb-1.5 text-xs ${
                                    isDark ? 'text-slate-200' : 'text-slate-800'
                                  }`}
                                >
                                  {UI_COPY.projects.challengeLabel[lang]}
                                </span>
                                <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                                  {project.challenge[lang]}
                                </p>
                              </div>
                              <div
                                className={`md:border-l md:pl-10 ${
                                  isDark ? 'border-slate-800/80' : 'border-slate-300/80'
                                }`}
                              >
                                <span
                                  className={`font-extrabold block mb-1.5 text-xs ${
                                    isDark ? 'text-slate-200' : 'text-slate-800'
                                  }`}
                                >
                                  {UI_COPY.projects.solutionLabel[lang]}
                                </span>
                                <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                                  {project.solution[lang]}
                                </p>
                              </div>
                            </div>

                            <div className="space-y-2.5">
                              <span
                                className={`text-xs font-extrabold block ${
                                  isDark ? 'text-slate-200' : 'text-slate-800'
                                }`}
                              >
                                {UI_COPY.projects.deliverablesLabel[lang]}
                              </span>
                              <ul className="space-y-2 max-w-4xl">
                                {project.highlights.map((h, i) => (
                                  <li
                                    key={i}
                                    className={`text-xs sm:text-sm flex items-start gap-2.5 ${
                                      isDark ? 'text-slate-300' : 'text-slate-700'
                                    }`}
                                  >
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                                        isDark ? 'bg-blue-400/80' : 'bg-blue-700/80'
                                      }`}
                                    />
                                    <span>{h[lang]}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Footer Row: Stack & Expand Trigger */}
                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs">
                          <span className="font-extrabold text-slate-500">Stack:</span>
                          {project.stack.map((tech, tIdx) => (
                            <React.Fragment key={tech}>
                              <span
                                onMouseEnter={() => sounds.playHover()}
                                className={`font-semibold transition-colors cursor-default ${
                                  isDark
                                    ? 'text-slate-300 hover:text-white'
                                    : 'text-slate-700 hover:text-black'
                                }`}
                              >
                                {tech}
                              </span>
                              {tIdx < project.stack.length - 1 && (
                                <span className="opacity-25">•</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleExpand(project.id)}
                          onMouseEnter={() => sounds.playHover()}
                          aria-expanded={isExpanded}
                          className={`inline-flex items-center gap-1.5 text-xs font-bold shrink-0 self-start sm:self-auto px-3 py-1.5 rounded-full border transition-colors ${
                            isDark
                              ? 'bg-[#1A202C] hover:bg-[#232B3A] border-slate-700/70 text-slate-200'
                              : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] border-slate-300 text-slate-800'
                          }`}
                        >
                          <span>
                            {isExpanded
                              ? UI_COPY.projects.hideArch[lang]
                              : project.images.length > 3
                              ? `${UI_COPY.projects.readArchPrefix[lang]} ${project.images.length} ${UI_COPY.projects.snapshotsWord[lang]}`
                              : UI_COPY.projects.readArch[lang]}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </article>
                  </SpotlightSurface>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* COMPACT ROW LEDGER: Thesis Research & Additional Technical Builds */}
      <div className="pt-8 space-y-5">
        <h3
          className={`text-lg sm:text-xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}
        >
          {UI_COPY.projects.additionalHeading[lang]}
        </h3>

        <div
          className={`border-t border-b divide-y ${
            isDark
              ? 'border-slate-700/60 divide-slate-800/75'
              : 'border-slate-300/80 divide-slate-300/70'
          }`}
        >
          {ADDITIONAL_BUILDS.map((build, bIdx) => (
            <motion.div
              key={build.title.en}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: bIdx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-0.5">
                <h4
                  className={`text-sm sm:text-base font-extrabold tracking-tight ${
                    isDark ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {build.title[lang]}
                </h4>
                <span className="text-xs font-semibold text-slate-400 block">
                  {build.context[lang]}
                </span>
              </div>

              <div className="lg:col-span-7 space-y-1.5">
                <div className={`text-xs font-bold ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                  {build.stack}
                </div>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {build.summary[lang]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
