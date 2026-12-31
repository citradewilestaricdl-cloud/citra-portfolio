import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  CARD_HOVER_CLASS,
  DARK_CARD_HOVER_CLASS,
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
} from '../components/motion';
import type { LightboxItem } from '../data/portfolio';

interface HotelProjectSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

const HOTEL_GALLERY: LightboxItem[] = [
  {
    src: '/assets/proj-hotel-dashboard.png',
    title: 'Hotel booking dashboard — Tableau',
    subtitle: 'Interactive BI dashboard analyzing revenue, guests, stay duration, and payment methods',
  },
  {
    src: '/assets/proj-hotel-schema.png',
    title: 'Star schema data model',
    subtitle: 'One fact table connected to four dimension tables',
  },
  {
    src: '/assets/proj-hotel-notebook.png',
    title: 'Python ETL notebook',
    subtitle: 'Data preparation, deduplication, and fact table loading in Google Colab',
  },
];

export function HotelProjectSection({ onOpenLightbox }: HotelProjectSectionProps) {
  return (
    <section id="project-hotel" className="wash-hotel relative w-full py-12 sm:py-14 lg:py-[42px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="05  /  SELECTED PROJECTS  ·  PROJECT 01"
          title="Hotel booking dashboard"
          subtitle="Business intelligence dashboard  ·  2026"
        />

        <div className="mt-[28px] grid grid-cols-1 gap-[19px] lg:grid-cols-[485fr_632fr]">
          {/* Light brief card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className={`flex flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-6 ${CARD_HOVER_CLASS}`}
          >
            <h3 className="eyebrow text-[#782340]">PROJECT OVERVIEW</h3>
            <p className="mt-2.5 text-[14px] leading-[20px] text-[#665058]">
              Turned raw hotel booking data into an interactive dashboard to analyze revenue, customers, length of stay, and payment methods.
            </p>

            <h3 className="eyebrow mt-6 text-[#782340]">KEY CONTRIBUTION</h3>
            <ul className="mt-2.5 space-y-1 text-[14px] leading-[20px] text-[#665058]">
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Data preparation: Cleaned duplicates, inconsistent labels, and missing values.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Data modeling: Designed a star schema with one fact table and four dimension tables.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#782340]">•</span>
                <span>Visualization: Built a Tableau dashboard to track key performance metrics and trends.</span>
              </li>
            </ul>

            <div className="mt-auto pt-8">
              <div className="rounded-[12px] bg-[#f2dfe3] p-5 transition-colors duration-200 hover:bg-[#ecd4da]">
                <p className="eyebrow text-[#782340]">TOOLS &amp; METHOD</p>
                <p className="mt-2 text-[14px] leading-[20px] text-[#665058]">
                  Python (Pandas) &nbsp;/&nbsp; Google Colab &nbsp;/&nbsp; Tableau &nbsp;/&nbsp; ETL &nbsp;/&nbsp; Star Schema
                </p>
              </div>
            </div>
          </motion.div>

          {/* Dark wine showcase card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, delay: 0.1, ease: EDITORIAL_EASE }}
            className={`relative flex flex-col overflow-hidden rounded-[22px] border border-[#e8d3d4] bg-[#50182b] p-6 ${DARK_CARD_HOVER_CLASS}`}
          >
            {/* Subtle ambient wine sheen */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.18, 0.32, 0.18], scale: [1, 1.08, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#e3b9c3]/20 blur-3xl"
            />

            <h3 className="eyebrow relative z-10 text-[#f8d4d9]">RESULT &amp; DOCUMENTATION</h3>

            <button
              type="button"
              onClick={() => onOpenLightbox(HOTEL_GALLERY, 0)}
              className="group relative z-10 mt-4 flex w-full cursor-pointer items-center justify-center rounded-[12px] p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f8d4d9]"
            >
              <img
                src="/assets/proj-hotel-dashboard.png"
                alt="Hotel booking Tableau dashboard laptop mockup"
                className="max-h-[244px] w-auto object-contain transition-transform duration-400 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute right-2 top-2 flex items-center gap-1 rounded-full bg-[#431426]/85 px-2.5 py-1 text-[11px] font-semibold text-[#fff3e9] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="size-3" /> Zoom
              </span>
            </button>

            <div className="relative z-10 mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onOpenLightbox(HOTEL_GALLERY, 1)}
                className="group relative flex h-[120px] cursor-pointer items-center justify-center rounded-[11px] bg-[#fffcf8] p-2 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f8d4d9]"
              >
                <img
                  src="/assets/proj-hotel-schema.png"
                  alt="Hotel booking star schema diagram"
                  className="max-h-full w-auto rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute bottom-2 right-2 flex size-6 items-center justify-center rounded-full bg-[#782340]/90 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="size-3" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenLightbox(HOTEL_GALLERY, 2)}
                className="group relative flex h-[120px] cursor-pointer items-center justify-center rounded-[11px] bg-[#fffcf8] p-2 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f8d4d9]"
              >
                <img
                  src="/assets/proj-hotel-notebook.png"
                  alt="Python ETL notebook screenshot"
                  className="max-h-full w-auto rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute bottom-2 right-2 flex size-6 items-center justify-center rounded-full bg-[#782340]/90 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="size-3" />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
