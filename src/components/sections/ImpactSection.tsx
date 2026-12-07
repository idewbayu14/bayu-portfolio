import React from 'react';
import { motion } from 'motion/react';
import { sounds } from '../../utils/audio';
import { IMPACT_STATS, Lang, UI_COPY } from '../../data/portfolio';
import { AnimatedCounter } from '../AnimatedCounter';

interface ImpactSectionProps {
  isDark: boolean;
  lang: Lang;
}

export const ImpactSection: React.FC<ImpactSectionProps> = ({ isDark, lang }) => {
  return (
    <motion.section
      id="impact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8 scroll-mt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <h2
          className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}
        >
          {UI_COPY.impact.heading[lang]}
        </h2>
        <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {UI_COPY.impact.subtitle[lang]}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
        {IMPACT_STATS.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => sounds.playHover()}
            className="group/stat relative pt-5"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute top-0 left-0 right-0 h-[1px] origin-left transition-colors duration-300 ${
                isDark
                  ? 'bg-slate-700/70 group-hover/stat:bg-blue-400/80'
                  : 'bg-slate-300/85 group-hover/stat:bg-blue-700/80'
              }`}
            />
            <div
              className={`text-4xl sm:text-[2.75rem] font-black tracking-tighter leading-none mb-2.5 transition-colors ${
                isDark
                  ? 'text-white group-hover/stat:text-blue-400'
                  : 'text-slate-950 group-hover/stat:text-blue-700'
              }`}
            >
              <AnimatedCounter value={stat.value} />
            </div>
            <div
              className={`text-sm font-extrabold mb-1 ${
                isDark ? 'text-slate-100' : 'text-slate-900'
              }`}
            >
              {stat.label[lang]}
            </div>
            <div
              className={`text-xs font-semibold mb-2 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {stat.context}
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {stat.desc[lang]}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
