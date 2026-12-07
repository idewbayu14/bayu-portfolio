import React from 'react';
import { motion } from 'motion/react';
import { sounds } from '../../utils/audio';
import { Lang, SKILL_GROUPS, UI_COPY } from '../../data/portfolio';

interface SkillsSectionProps {
  isDark: boolean;
  lang: Lang;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ isDark, lang }) => {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6 scroll-mt-24"
    >
      <div>
        <h2
          className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}
        >
          {UI_COPY.skills.heading[lang]}
        </h2>
      </div>

      <div
        className={`border-t border-b divide-y ${
          isDark
            ? 'border-slate-700/60 divide-slate-800/75'
            : 'border-slate-300/80 divide-slate-300/70'
        }`}
      >
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-7"
          >
            <div className="lg:col-span-5 space-y-1">
              <h3
                className={`text-base font-extrabold tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {group.title[lang]}
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {group.description[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm">
              {group.tools.map((tool, tIdx) => (
                <React.Fragment key={tool}>
                  <span
                    onMouseEnter={() => sounds.playHover()}
                    className={`font-semibold transition-colors cursor-default ${
                      isDark
                        ? 'text-slate-200 hover:text-blue-400'
                        : 'text-slate-800 hover:text-blue-700'
                    }`}
                  >
                    {tool}
                  </span>
                  {tIdx < group.tools.length - 1 && (
                    <span className="opacity-25 text-xs">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
