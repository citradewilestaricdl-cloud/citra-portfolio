import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';
import { SOFT_SKILLS, TECHNICAL_SKILLS, TOOLS } from '../data/portfolio';

export function SkillsSection() {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  return (
    <section id="skills" className="wash-skills relative w-full py-12 sm:py-14 lg:py-[42px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="02  /  CAPABILITIES"
          title="Tools & skills"
          subtitle="From making sense of data to creating content that connects."
        />

        <div className="mt-[26px] grid grid-cols-1 gap-4 lg:grid-cols-[408fr_347fr_347fr]">
          {/* Toolkit & portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className="group relative flex min-h-[444px] flex-col overflow-hidden rounded-[22px] border border-[#e8d3d4] bg-[#e5cbd1] p-5 pb-0 transition-[border-color,box-shadow] duration-300 hover:border-[#d5afb7] hover:shadow-[0_18px_36px_-14px_rgba(81,25,45,0.16)]"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="eyebrow text-[#782340]">TOOLKIT</h3>
              <div className="relative h-[22px] min-w-[120px] text-right">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={hoveredTool ?? 'hint'}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.18 }}
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      hoveredTool
                        ? 'bg-[#782340] text-[#fffcf8]'
                        : 'text-[#613348]'
                    }`}
                  >
                    {hoveredTool ?? 'Hover an icon'}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* White tool tray */}
            <div className="mt-4 grid grid-cols-5 place-items-center gap-x-2 gap-y-3 rounded-[14px] bg-[#fffcf8] px-3 py-4 shadow-[0_2px_10px_rgba(81,25,45,0.04)]">
              {TOOLS.map((tool, i) => (
                <motion.button
                  key={tool.name}
                  type="button"
                  title={tool.name}
                  aria-label={tool.name}
                  onMouseEnter={() => setHoveredTool(tool.name)}
                  onMouseLeave={() => setHoveredTool(null)}
                  onFocus={() => setHoveredTool(tool.name)}
                  onBlur={() => setHoveredTool(null)}
                  initial={{ opacity: 0, scale: 0.82 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.38, delay: 0.04 * i, ease: EDITORIAL_EASE }}
                  whileHover={{ y: -5, scale: 1.14 }}
                  whileTap={{ scale: 0.94 }}
                  className="flex size-12 cursor-pointer items-center justify-center rounded-[10px] transition-colors duration-200 hover:bg-[#f2dfe3]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src={tool.src}
                    alt={tool.name}
                    className={`${tool.aspectClass} object-contain`}
                  />
                </motion.button>
              ))}
            </div>

            {/* Portrait & floating arc */}
            <div className="relative mt-auto flex h-[250px] w-full items-end justify-center pt-4">
              <motion.img
                src="/assets/svg/skills-arc.svg"
                alt=""
                aria-hidden="true"
                animate={{ scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-[2px] left-1/2 w-[237px] -translate-x-1/2 select-none"
              />
              <img
                src="/assets/portrait-skills.png"
                alt="Citra Dewi Lestari skills portrait"
                className="pointer-events-none relative z-10 h-[248px] w-auto translate-x-2 object-contain object-bottom select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Technical skills */}
          <SkillCard title="Technical skills" items={TECHNICAL_SKILLS} delay={0.08} />

          {/* Soft skills */}
          <SkillCard title="Soft skills" items={SOFT_SKILLS} delay={0.16} />
        </div>
      </div>
    </section>
  );
}

function SkillCard({ title, items, delay }: { title: string; items: string[]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.62, delay, ease: EDITORIAL_EASE }}
      className={`flex min-h-[444px] flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] px-6 py-10 sm:py-[54px] ${CARD_HOVER_CLASS}`}
    >
      <h3 className="font-display text-[32px] leading-[42px] font-normal text-[#51192d]">
        {title}
      </h3>
      <ul className="mt-5 space-y-[12px]">
        {items.map((skill, idx) => (
          <motion.li
            key={skill}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.38, delay: delay + idx * 0.032, ease: EDITORIAL_EASE }}
            className="group flex items-center gap-[13px] text-[15px] leading-[22px] text-[#2f1b22] transition-transform duration-200 hover:translate-x-1.5"
          >
            <img
              src="/assets/svg/list-marker.svg"
              alt=""
              aria-hidden="true"
              className="size-[5px] shrink-0 transition-transform duration-200 group-hover:scale-150"
            />
            <span className="transition-colors duration-200 group-hover:text-[#782340]">
              {skill}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
