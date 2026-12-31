import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/portfolio';
import { CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';

export function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const haloScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.04, 0.96]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [14, -10]);

  return (
    <section id="about" ref={ref} className="wash-about relative w-full py-12 sm:py-14 lg:py-[45px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <motion.p
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="eyebrow text-[#782340]"
        >
          01 &nbsp;/&nbsp; ABOUT
        </motion.p>

        {/* Top bio split */}
        <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-[36px] items-start">
          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            className="group relative mx-auto w-full max-w-[300px] aspect-[300/386] overflow-hidden rounded-[22px] border border-[#e8d3d4] bg-[#f2dfe3] transition-shadow duration-500 hover:shadow-[0_18px_36px_-14px_rgba(81,25,45,0.2)]"
          >
            <motion.div
              style={{ scale: haloScale }}
              className="pointer-events-none absolute left-[9.3%] top-[13.2%] w-[80.7%] select-none"
            >
              <motion.img
                src="/assets/svg/about-halo.svg"
                alt=""
                aria-hidden="true"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="block w-full h-auto"
              />
            </motion.div>
            <motion.img
              style={{ y: portraitY }}
              src="/assets/portrait-about.png"
              alt="Citra Dewi Lestari in maroon blazer"
              className="pointer-events-none absolute bottom-0 left-1/2 h-[93.5%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>

          {/* Bio paragraphs with staggered editorial reveal */}
          <div className="flex flex-col">
            <div className="overflow-hidden pb-1">
              <motion.h2
                initial={{ opacity: 0, y: '65%' }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.72, delay: 0.06, ease: EDITORIAL_EASE }}
                className="font-display text-[clamp(2.35rem,4.7vw,3.75rem)] leading-[1.2] font-normal text-[#51192d]"
              >
                I’m Citra Dewi Lestari
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, delay: 0.14, ease: EDITORIAL_EASE }}
              className="mt-4 text-[17px] sm:text-[18px] leading-[1.52] text-[#2f1b22]"
            >
              Hi, I’m Citra Dewi Lestari, an Information Systems undergraduate at Universitas Singaperbangsa Karawang with a strong interest in Data Analyst roles as well as digital marketing.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.55] text-[#665058]"
            >
              I enjoy turning data into clear insights that support decision-making. I use Python, SQL, Excel, and Tableau to clean, analyze, and visualize data. I also enjoy the creative side of planning marketing strategies and producing social media content to build brand awareness.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, delay: 0.3, ease: EDITORIAL_EASE }}
              className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.55] text-[#665058]"
            >
              Through academic projects, work experience, and organizational activities, I have learned to think analytically, solve problems, and collaborate in a team. I’m eager to keep learning and to take on opportunities where data, technology, and creativity meet.
            </motion.p>
          </div>
        </div>

        {/* Bottom 3-column bento */}
        <div className="mt-7 grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-[371fr_376fr_361fr]">
          {/* Education */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className={`flex min-h-[224px] flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-5 ${CARD_HOVER_CLASS}`}
          >
            <h3 className="eyebrow text-[#782340]">EDUCATION</h3>
            <div className="mt-4 flex items-start gap-[11px]">
              <img
                src="/assets/logo-unsika.png"
                alt="Universitas Singaperbangsa Karawang logo"
                className="h-[38px] w-[34px] shrink-0 object-contain transition-transform duration-300 hover:scale-110"
              />
              <div>
                <p className="text-[14px] font-semibold leading-[20px] text-[#2f1b22]">
                  Universitas Singaperbangsa Karawang
                </p>
                <p className="mt-1 text-[13px] leading-[18px] text-[#665058]">
                  Information Systems &nbsp;·&nbsp; GPA: 3.92/4.00
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-[11px]">
              <img
                src="/assets/logo-sman2.png"
                alt="SMA Negeri 2 Karawang logo"
                className="size-[34px] shrink-0 object-contain transition-transform duration-300 hover:scale-110"
              />
              <div>
                <p className="text-[14px] font-semibold leading-[20px] text-[#2f1b22]">
                  SMA Negeri 2 Karawang
                </p>
                <p className="mt-1 text-[13px] leading-[18px] text-[#665058]">
                  Science &nbsp;·&nbsp; Grade: 89.27/100
                </p>
              </div>
            </div>
          </motion.article>

          {/* Scholarship & exchange */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className={`flex min-h-[224px] flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-5 ${CARD_HOVER_CLASS}`}
          >
            <h3 className="eyebrow text-[#782340]">SCHOLARSHIP &amp; EXCHANGE</h3>
            <div className="mt-4">
              <p className="text-[16px] font-semibold leading-[21px] text-[#2f1b22]">
                Student Exchange
              </p>
              <p className="mt-1 text-[14px] leading-[20px] text-[#665058]">
                Universitas Negeri Padang, Informatics Engineering (Aug – Dec 2026)
              </p>
            </div>
            <div className="mt-5">
              <p className="text-[16px] font-semibold leading-[21px] text-[#2f1b22]">
                Karawang Cerdas Scholarship
              </p>
              <p className="mt-1 text-[14px] leading-[18px] text-[#665058]">
                Awardee in 2025 &amp; 2026
              </p>
            </div>
          </motion.article>

          {/* Résumé & contact */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
            className={`flex min-h-[224px] flex-col justify-between rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-5 md:col-span-2 lg:col-span-1 ${CARD_HOVER_CLASS}`}
          >
            <div>
              <h3 className="eyebrow text-[#782340]">RÉSUMÉ &amp; CONTACT</h3>
              <div className="mt-4 flex items-center gap-4">
                <a
                  href={EXTERNAL_LINKS.cv}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Scan or open CV on Google Drive"
                  className="shrink-0 overflow-hidden rounded-[8px] border border-[#e8d3d4] bg-white p-1 transition-all duration-300 hover:scale-105 hover:shadow-md"
                >
                  <img
                    src="/assets/cv-qr.png"
                    alt="QR code linking to Citra Dewi Lestari CV"
                    className="size-[74px] object-contain"
                  />
                </a>
                <div>
                  <a
                    href={EXTERNAL_LINKS.cv}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 text-[17px] font-semibold leading-[22px] text-[#782340] transition-colors hover:text-[#51192d]"
                  >
                    <span>Open CV</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <p className="mt-1 text-[13px] leading-[17px] text-[#665058]">
                    Scan or open the CV
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-[13px]">
              <a
                href={EXTERNAL_LINKS.emailHref}
                className="block truncate text-[14px] text-[#2f1b22] transition-colors hover:text-[#782340]"
              >
                {EXTERNAL_LINKS.email}
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={EXTERNAL_LINKS.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-0.5 font-semibold text-[14px] text-[#782340] hover:text-[#51192d]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={EXTERNAL_LINKS.phoneHref}
                  className="text-[#665058] transition-colors hover:text-[#782340]"
                >
                  {EXTERNAL_LINKS.phone}
                </a>
                <a
                  href={EXTERNAL_LINKS.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#665058] transition-colors hover:text-[#782340]"
                >
                  {EXTERNAL_LINKS.instagramLabel}
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
