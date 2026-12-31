import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';
import { EXTERNAL_LINKS, type LightboxItem } from '../data/portfolio';

interface WebPlatformsSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

const BEASKIT_GALLERY: LightboxItem[] = [
  {
    src: '/assets/proj-beaskit-screens.png',
    title: 'Beaskit — Scholarship & mentoring web platform',
    subtitle: 'Flutter Web responsive interface · beaskit-a210e.web.app',
  },
];

const SIKAP_GALLERY: LightboxItem[] = [
  {
    src: '/assets/proj-sikap-screens.png',
    title: 'SIKAP — Employee family data interface',
    subtitle: 'TypeScript & MySQL web application',
  },
  {
    src: '/assets/proj-sikap-schema.png',
    title: 'SIKAP — Relational database schema',
    subtitle: 'Employee & family records entity diagram',
  },
];

export function WebPlatformsSection({ onOpenLightbox }: WebPlatformsSectionProps) {
  return (
    <section id="project-platforms" className="wash-platforms relative w-full py-12 sm:py-14 lg:py-[42px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="06  /  SELECTED PROJECTS  ·  PROJECTS 02–03"
          title="Web platforms"
          subtitle="Scholarship access and employee family data  ·  2026"
        />

        <div className="mt-[28px] grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Beaskit */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className={`flex flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-6 ${CARD_HOVER_CLASS}`}
          >
            <p className="eyebrow text-[#782340]">PROJECT 02</p>
            <h3 className="font-display mt-2 text-[35px] leading-[44px] font-normal text-[#2f1b22]">
              Beaskit
            </h3>
            <p className="mt-1 text-[16px] font-semibold leading-[23px] text-[#782340]">
              Scholarship &amp; mentoring web platform
            </p>

            <h4 className="eyebrow mt-5 text-[#782340]">PROJECT OVERVIEW</h4>
            <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
              A responsive web app that helps students find scholarships, track application requirements, and book mentoring sessions.
            </p>

            <h4 className="eyebrow mt-4 text-[#782340]">KEY CONTRIBUTION</h4>
            <ul className="mt-2 space-y-0.5 text-[14px] leading-[20px] text-[#665058]">
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Analyzed user needs for the mentee scholarship module.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Built scholarship search, detail, and bookmark pages in Flutter Web.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Developed a progress tracker and document checklist.</span>
              </li>
            </ul>

            <h4 className="eyebrow mt-5 text-[#782340]">TOOLS &amp; METHOD</h4>
            <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
              Flutter (Dart) &nbsp;/&nbsp; Firebase Authentication &nbsp;/&nbsp; Cloud Firestore &nbsp;/&nbsp; Firebase Hosting &nbsp;/&nbsp; GitHub
            </p>

            <div className="mt-auto pt-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[13px] bg-[#f2dfe3] px-5 py-3 sm:min-h-[128px]">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(BEASKIT_GALLERY, 0)}
                  className="group cursor-pointer rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src="/assets/proj-beaskit-screens.png"
                    alt="Beaskit responsive multi-device screens"
                    className="h-[125px] sm:-my-3 sm:h-[144px] w-auto object-contain transition-transform duration-400 ease-out group-hover:-translate-y-2 group-hover:scale-[1.06]"
                  />
                </button>
                <div className="text-center sm:text-left shrink-0">
                  <p className="text-[13px] font-semibold leading-[17px] text-[#2f1b22]">
                    BEASISWA KITA
                  </p>
                  <a
                    href={EXTERNAL_LINKS.beaskitHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-1 inline-flex items-center gap-1 text-[13px] font-semibold leading-[17px] text-[#782340] transition-colors hover:text-[#51192d]"
                  >
                    <span>beaskit-a210e.web.app</span>
                    <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>

          {/* SIKAP */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, delay: 0.1, ease: EDITORIAL_EASE }}
            className={`flex flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-6 ${CARD_HOVER_CLASS}`}
          >
            <p className="eyebrow text-[#782340]">PROJECT 03</p>
            <h3 className="font-display mt-2 text-[35px] leading-[44px] font-normal text-[#2f1b22]">
              SIKAP
            </h3>
            <p className="mt-1 text-[16px] font-semibold leading-[23px] text-[#782340]">
              Web-based family data information system
            </p>

            <h4 className="eyebrow mt-5 text-[#782340]">PROJECT OVERVIEW</h4>
            <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
              A web system for managing employee family data, replacing manual records and supporting payroll and BPJS reporting.
            </p>

            <h4 className="eyebrow mt-4 text-[#782340]">KEY CONTRIBUTION</h4>
            <ul className="mt-2 space-y-0.5 text-[14px] leading-[20px] text-[#665058]">
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Defined requirements and created DFD, UML, and ERD diagrams.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Built family data input, status updates, and CSV export in TypeScript.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Implemented MySQL to store employee and family records.</span>
              </li>
            </ul>

            <h4 className="eyebrow mt-5 text-[#782340]">TOOLS &amp; METHOD</h4>
            <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
              TypeScript &nbsp;/&nbsp; MySQL &nbsp;/&nbsp; DFD &nbsp;/&nbsp; UML &nbsp;/&nbsp; ERD
            </p>

            <div className="mt-auto pt-6">
              <div className="flex flex-col sm:flex-row items-center justify-around gap-3 rounded-[13px] bg-[#f2dfe3] px-4 py-3 sm:min-h-[128px]">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(SIKAP_GALLERY, 0)}
                  className="group cursor-pointer rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src="/assets/proj-sikap-screens.png"
                    alt="SIKAP multi-device mockups"
                    className="h-[125px] sm:-my-4 sm:h-[144px] w-auto object-contain transition-transform duration-400 ease-out group-hover:-translate-y-2 group-hover:scale-[1.06]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(SIKAP_GALLERY, 1)}
                  className="group cursor-pointer rounded-[4px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src="/assets/proj-sikap-schema.png"
                    alt="SIKAP database schema diagram"
                    className="h-[110px] w-auto rounded-[4px] object-contain transition-transform duration-400 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.07]"
                  />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
