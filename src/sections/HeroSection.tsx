import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_EASE } from '../components/motion';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const haloOuterY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const haloInnerY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="wash-hero relative w-full overflow-x-clip"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 py-12 sm:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_479px] lg:gap-12 lg:px-[72px] lg:py-[47px] lg:min-h-[700px]">
        {/* Left editorial hero */}
        <div className="flex flex-col items-start">
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="eyebrow text-[#782340]"
          >
            SELECTED WORK &nbsp;/&nbsp; DATA &amp; MARKETING
          </motion.p>

          <div className="mt-5 sm:mt-7 overflow-hidden">
            <motion.h1
              initial={{ y: '105%', opacity: 0.15 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-display text-[clamp(3.2rem,10.5vw,7rem)] leading-[1.06] sm:leading-[1.12] font-normal tracking-[-0.02em] text-[#51192d]"
            >
              PORTFOLIO
            </motion.h1>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.24, ease: EDITORIAL_EASE }}
            className="mt-6 sm:mt-9 h-px w-full max-w-[580px] origin-left bg-[#e8d3d4]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EDITORIAL_EASE }}
            className="mt-6 text-[21px] sm:text-[26px] leading-[1.35] font-semibold text-[#2f1b22]"
          >
            Data Analyst &nbsp;·&nbsp; Digital Marketing
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EDITORIAL_EASE }}
            className="mt-4 max-w-[540px] text-[16px] sm:text-[19px] leading-[1.52] text-[#665058]"
          >
            Information Systems student who enjoys turning data into insights and creating content that builds brand awareness.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: EDITORIAL_EASE }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('project-hotel')}
              className="group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-[30px] bg-[#782340] px-5 py-[14px] text-[15px] font-semibold leading-[20px] text-white transition-[background-color,box-shadow] duration-300 hover:bg-[#51192d] hover:shadow-[0_12px_26px_rgba(120,35,64,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#51192d] focus-visible:ring-offset-2"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10">Explore projects</span>
              <ArrowRight className="relative z-10 size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('about')}
              className="inline-flex cursor-pointer items-center rounded-[30px] bg-[#f2dfe3] px-5 py-[14px] text-[15px] font-semibold leading-[20px] text-[#782340] transition-[background-color,box-shadow] duration-300 hover:bg-[#e5cbd1] hover:shadow-[0_8px_20px_rgba(120,35,64,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340] focus-visible:ring-offset-2"
            >
              More about me
            </motion.button>
          </motion.div>
        </div>

        {/* Right portrait showcase card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
          className="group relative mx-auto w-full max-w-[479px] aspect-[479/600] overflow-hidden rounded-[22px] border border-[#e8d3d4] bg-[#50182b] transition-shadow duration-500 hover:shadow-[0_24px_48px_-18px_rgba(80,24,43,0.45)]"
        >
          {/* Card top metadata */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease: EDITORIAL_EASE }}
            className="relative z-20 flex items-center justify-between px-6 pt-[29px]"
          >
            <span className="eyebrow text-[#f8d4d9]">INFORMATION SYSTEMS</span>
            <span className="eyebrow text-[#f8d4d9]">01</span>
          </motion.div>

          {/* Outer SVG halo: scroll parallax wrapper + gentle ambient breathe */}
          <motion.div
            style={{ y: haloOuterY }}
            className="pointer-events-none absolute left-[9.6%] top-[13.7%] w-[80.4%] select-none"
          >
            <motion.img
              src="/assets/svg/home-halo-outer.svg"
              alt=""
              aria-hidden="true"
              animate={{ scale: [1, 1.035, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              className="block w-full h-auto"
            />
          </motion.div>

          {/* Inner SVG halo: counter-phase ambient drift */}
          <motion.div
            style={{ y: haloInnerY }}
            className="pointer-events-none absolute left-[15.7%] top-[18.3%] w-[68.3%] select-none"
          >
            <motion.img
              src="/assets/svg/home-halo-inner.svg"
              alt=""
              aria-hidden="true"
              animate={{ scale: [1, 0.965, 1], opacity: [0.95, 0.78, 0.95] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              className="block w-full h-auto"
            />
          </motion.div>

          {/* Cover portrait cutout */}
          <motion.img
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EDITORIAL_EASE }}
            src="/assets/portrait-cover.png"
            alt="Citra Dewi Lestari portrait"
            className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[82.2%] w-auto max-w-none -translate-x-[53%] object-contain object-bottom select-none transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />

          {/* Bottom caption plate */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: EDITORIAL_EASE }}
            className="absolute inset-x-0 bottom-0 z-20 flex h-[57px] items-center justify-between bg-[#69253c] px-6"
          >
            <span className="eyebrow text-[#fff7ed]">DATA ANALYST</span>
            <span className="eyebrow text-[#fff7ed]">DIGITAL MARKETING</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
