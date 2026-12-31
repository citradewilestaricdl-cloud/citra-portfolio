import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { DARK_CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';

export function CreativePracticeSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const haloRotateLeft = useTransform(scrollYProgress, [0, 1], [-10, 14]);
  const haloRotateRight = useTransform(scrollYProgress, [0, 1], [10, -14]);
  const mcLift = useTransform(scrollYProgress, [0, 1], [16, -12]);

  return (
    <section
      id="other-experience"
      ref={ref}
      className="wash-creative relative w-full py-12 sm:py-14 lg:py-[42px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="09  /  CREATIVE PRACTICE"
          title="Other experience"
        />

        <div className="mt-[26px] grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Master of ceremony card */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className={`group relative flex min-h-[447px] flex-col overflow-hidden rounded-[22px] border border-[#e8d3d4] bg-[#431426] p-6 pb-0 ${DARK_CARD_HOVER_CLASS}`}
          >
            <h3 className="font-display text-[32px] sm:text-[33px] leading-[44px] font-normal text-[#fffcf8]">
              Master of ceremony
            </h3>
            <p className="mt-1 text-[15px] leading-[22px] text-[#fffcf8]/90">
              Hosted formal, semi-formal, and informal events.
            </p>

            <div className="relative mt-auto flex h-[320px] items-end justify-center pt-6">
              <motion.div
                style={{ rotate: haloRotateLeft }}
                className="pointer-events-none absolute bottom-[36px] left-1/2 w-[225px] -translate-x-1/2 select-none"
              >
                <motion.img
                  src="/assets/svg/mc-halo.svg"
                  alt=""
                  aria-hidden="true"
                  animate={{ scale: [1, 1.055, 1], opacity: [0.82, 1, 0.82] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="block w-full h-auto"
                />
              </motion.div>
              <motion.img
                style={{ y: mcLift }}
                src="/assets/creative-mc.png"
                alt="Citra Dewi Lestari Master of Ceremony collage"
                className="relative z-10 h-[325px] w-auto object-contain object-bottom drop-shadow-[0_7px_5px_rgba(0,0,0,0.25)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </motion.article>

          {/* Content creator card */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, delay: 0.1, ease: EDITORIAL_EASE }}
            className={`group relative flex min-h-[447px] flex-col overflow-hidden rounded-[22px] border border-[#e8d3d4] bg-[#50182b] p-6 pb-0 ${DARK_CARD_HOVER_CLASS}`}
          >
            <h3 className="font-display text-[32px] sm:text-[33px] leading-[44px] font-normal text-[#fff7ed]">
              Content creator
            </h3>
            <p className="mt-1 max-w-[480px] text-[15px] leading-[22px] text-[#fff7ed]/90">
              Created Instagram Reels independently and collaborated with several brands.
            </p>

            <div className="relative mt-auto flex h-[300px] items-end justify-center pb-5 pt-4">
              <motion.div
                style={{ rotate: haloRotateRight }}
                className="pointer-events-none absolute bottom-[34px] left-1/2 w-[230px] -translate-x-1/2 select-none"
              >
                <motion.img
                  src="/assets/svg/creator-halo.svg"
                  alt=""
                  aria-hidden="true"
                  animate={{ scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="block w-full h-auto"
                />
              </motion.div>
              <motion.img
                src="/assets/creative-reels.png"
                alt="Citra Dewi Lestari Instagram Reels showcase"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 h-[272px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
