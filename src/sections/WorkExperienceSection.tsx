import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';
import { WORK_EXPERIENCES, type LightboxItem } from '../data/portfolio';

interface WorkExperienceSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

export function WorkExperienceSection({ onOpenLightbox }: WorkExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const idCardY = useTransform(scrollYProgress, [0, 1], [-28, 36]);
  const idCardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0.5, 4.5]);

  return (
    <section
      id="work-experience"
      ref={sectionRef}
      className="wash-work relative w-full overflow-x-clip py-12 sm:py-14 lg:py-[42px]"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="04  /  EXPERIENCE"
          title="Work experience"
          subtitle="Hands-on work in marketing, customer engagement, and field data collection."
        />

        <div className="relative mt-[26px] lg:pr-[190px]">
          <div className="flex flex-col gap-[18px]">
            {WORK_EXPERIENCES.map((job, idx) => {
              const items: LightboxItem[] = job.media.map((m) => ({
                src: m.src,
                title: `${job.company} — ${job.role}`,
                subtitle: m.alt,
              }));

              return (
                <motion.article
                  key={job.company}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.62, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                  className={`grid grid-cols-1 items-center gap-5 rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-[22px] md:grid-cols-[minmax(0,1fr)_auto] ${CARD_HOVER_CLASS}`}
                >
                  <div>
                    <p className="eyebrow text-[#782340]">{job.company}</p>
                    <h3 className="font-display mt-2 text-[24px] sm:text-[25px] leading-[31px] font-normal text-[#2f1b22]">
                      {job.role}
                    </h3>
                    {job.tagline && (
                      <p className="mt-2 text-[14px] font-medium text-[#665058]">{job.tagline}</p>
                    )}
                    <ul className="mt-1.5 space-y-0.5 text-[14px] leading-[21px] text-[#665058]">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-[#782340] shrink-0">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-center md:justify-end gap-3 shrink-0 md:pr-2">
                    {job.media.map((m, mIdx) => (
                      <button
                        key={m.src}
                        type="button"
                        onClick={() => onOpenLightbox(items, mIdx)}
                        className="group cursor-pointer overflow-hidden rounded-[12px] transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                      >
                        <img src={m.src} alt={m.alt} className={m.className} />
                      </button>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Floating decorative lanyard ID card: scroll pendulum wrapper + ambient float inner */}
          <motion.div
            style={{ y: idCardY, rotate: idCardRotate, transformOrigin: 'top center' }}
            className="hidden lg:block pointer-events-auto absolute right-[-24px] top-[148px] z-20 w-[227px] select-none"
          >
            <motion.img
              src="/assets/work-id-card.png"
              alt="Decorative ID card for Citra Dewi Lestari"
              animate={{ y: [0, -7, 0], rotate: [-1.2, 1.4, -1.2] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ rotate: 4, scale: 1.04 }}
              style={{ transformOrigin: 'top center' }}
              className="block w-full h-auto drop-shadow-[0_14px_26px_rgba(67,20,38,0.18)]"
            />
          </motion.div>
        </div>

        {/* Tablet/Mobile inline ID badge decoration */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mt-6 flex justify-center lg:hidden"
        >
          <motion.img
            src="/assets/work-id-card.png"
            alt="Decorative ID card for Citra Dewi Lestari"
            animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[175px] h-auto drop-shadow-[0_10px_18px_rgba(67,20,38,0.16)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
