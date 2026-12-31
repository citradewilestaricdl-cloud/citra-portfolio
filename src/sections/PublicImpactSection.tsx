import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';
import { PKM_HIGHLIGHTS, type LightboxItem } from '../data/portfolio';

interface PublicImpactSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

const SIMT_GALLERY: LightboxItem[] = [
  {
    src: '/assets/proj-simt-usecase.png',
    title: 'SIMT-IKN — Use case diagram',
    subtitle: 'System actors and functional requirements',
  },
  {
    src: '/assets/proj-simt-datamodel.png',
    title: 'SIMT-IKN — Data model diagram',
    subtitle: 'Centralized project, budget, and feedback entities',
  },
  {
    src: '/assets/proj-simt-mockups.png',
    title: 'SIMT-IKN — Mobile interface mockups',
    subtitle: 'Dashboards, budget tracking, and public feedback concept',
  },
];

const PKM_GALLERY: LightboxItem[] = [
  {
    src: '/assets/proj-sahabat-screens.png',
    title: 'PKM: Sahabat — Platform mockups',
    subtitle: 'Education, safe reporting, and creative showcase',
  },
  {
    src: '/assets/proj-arcadia-photo.png',
    title: 'Team Arcadia',
    subtitle: 'PKM: Sahabat community inclusion proposal team (2025)',
  },
];

export function PublicImpactSection({ onOpenLightbox }: PublicImpactSectionProps) {
  return (
    <section id="project-impact" className="wash-impact relative w-full py-12 sm:py-14 lg:py-[42px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="07  /  SELECTED PROJECTS & PROGRAMS"
          title="Systems for public impact"
          subtitle="A development transparency concept and an inclusion initiative  ·  2025"
        />

        <div className="mt-[28px] grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* SIMT-IKN */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className={`flex flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-6 ${CARD_HOVER_CLASS}`}
          >
            <p className="eyebrow text-[#782340]">PROJECT 04</p>
            <h3 className="font-display mt-2 text-[35px] leading-[44px] font-normal text-[#2f1b22]">
              SIMT-IKN
            </h3>
            <p className="mt-1 text-[16px] font-semibold leading-[23px] text-[#782340]">
              Development transparency system design
            </p>

            <h4 className="eyebrow mt-5 text-[#782340]">PROJECT OVERVIEW</h4>
            <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
              Designed an integrated information system concept to centralize project progress, budget data, and public feedback for Indonesia’s new capital city, Nusantara (IKN).
            </p>

            <h4 className="eyebrow mt-4 text-[#782340]">KEY CONTRIBUTION</h4>
            <ul className="mt-2 space-y-0.5 text-[14px] leading-[20px] text-[#665058]">
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Identified root causes using 5 Whys, Fishbone, and Pareto analysis.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Created DFD, ERD, and UML diagrams.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Designed mobile mockups for dashboards, budget tracking, and feedback.</span>
              </li>
            </ul>

            <h4 className="eyebrow mt-5 text-[#782340]">TOOLS &amp; METHOD</h4>
            <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
              5 Whys &nbsp;/&nbsp; Fishbone &nbsp;/&nbsp; Pareto &nbsp;/&nbsp; TELOS &nbsp;/&nbsp; DFD &nbsp;/&nbsp; ERD &nbsp;/&nbsp; UML &nbsp;/&nbsp; UI Mockup
            </p>

            <div className="mt-auto pt-8">
              <div className="grid grid-cols-3 items-center justify-items-center gap-3 rounded-[13px] bg-[#f2dfe3] px-4 py-3 sm:min-h-[137px]">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(SIMT_GALLERY, 0)}
                  className="group cursor-pointer rounded-[5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src="/assets/proj-simt-usecase.png"
                    alt="SIMT-IKN use case diagram"
                    className="max-h-[115px] w-auto rounded-[5px] object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-108"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(SIMT_GALLERY, 1)}
                  className="group cursor-pointer rounded-[5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src="/assets/proj-simt-datamodel.png"
                    alt="SIMT-IKN data model diagram"
                    className="max-h-[115px] w-auto rounded-[5px] object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-108"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(SIMT_GALLERY, 2)}
                  className="group cursor-pointer rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <motion.img
                    src="/assets/proj-simt-mockups.png"
                    alt="SIMT-IKN mobile mockups"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="max-h-[128px] sm:-mt-8 sm:max-h-[148px] w-auto object-contain transition-transform duration-400 group-hover:scale-[1.06]"
                  />
                </button>
              </div>
            </div>
          </motion.article>

          {/* PKM: Sahabat */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, delay: 0.1, ease: EDITORIAL_EASE }}
            className={`flex flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-6 ${CARD_HOVER_CLASS}`}
          >
            <p className="eyebrow text-[#782340]">PROGRAM EXPERIENCE &nbsp;/&nbsp; TEAM ARCADIA</p>
            <h3 className="font-display mt-2 text-[35px] leading-[44px] font-normal text-[#2f1b22]">
              PKM: Sahabat
            </h3>
            <p className="mt-1 text-[16px] font-semibold leading-[23px] text-[#782340]">
              Digital platform for gender equality &amp; inclusion
            </p>

            <h4 className="eyebrow mt-5 text-[#782340]">PROGRAM OVERVIEW</h4>
            <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
              A proposed digital platform offering education, safe reporting, and a creative showcase for women, children, and people with disabilities in Karawang.
            </p>

            <h4 className="eyebrow mt-4 text-[#782340]">KEY CONTRIBUTION</h4>
            <ul className="mt-2 space-y-0.5 text-[14px] leading-[20px] text-[#665058]">
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Helped identify community needs and partner challenges.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Contributed to the solution, activity plan, and proposal.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Helped design education, reporting, and community engagement features.</span>
              </li>
            </ul>

            <h4 className="eyebrow mt-5 text-[#782340]">PROGRAM HIGHLIGHTS</h4>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PKM_HIGHLIGHTS.map((stat) => (
                <motion.div
                  key={stat.caption}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-[11px] bg-[#f2dfe3] px-3 py-2.5 transition-colors duration-200 hover:bg-[#ecd4da]"
                >
                  <p className="text-[15px] font-semibold leading-[19px] text-[#782340]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] leading-[15px] text-[#665058]">{stat.caption}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-5">
              <div className="flex flex-col sm:flex-row items-center justify-around gap-4">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(PKM_GALLERY, 0)}
                  className="group cursor-pointer rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src="/assets/proj-sahabat-screens.png"
                    alt="Sahabat platform mockups"
                    className="h-[138px] w-auto object-contain transition-transform duration-400 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(PKM_GALLERY, 1)}
                  className="group cursor-pointer overflow-hidden rounded-[7px] border border-[#e8d3d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                >
                  <img
                    src="/assets/proj-arcadia-photo.png"
                    alt="Team Arcadia group photo"
                    className="h-[130px] w-auto object-cover transition-transform duration-400 ease-out group-hover:scale-108"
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
