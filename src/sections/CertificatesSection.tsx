import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';
import { CERTIFICATES, FEATURED_CERTIFICATE } from '../data/portfolio';
import type { LightboxItem } from '../data/portfolio';

interface CertificatesSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

const ALL_CERTIFICATES: LightboxItem[] = [...CERTIFICATES, FEATURED_CERTIFICATE];

export function CertificatesSection({ onOpenLightbox }: CertificatesSectionProps) {
  return (
    <section id="certificates" className="wash-certs relative w-full py-12 sm:py-14 lg:py-[42px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="08  /  RECOGNITION"
          title="Certificates"
          subtitle="Selected certificates, awards, and recognitions."
        />

        <div className="mt-[26px] grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_313px]">
          {/* 3x2 grid of landscape certificates */}
          <div className="grid grid-cols-1 gap-[19px] sm:grid-cols-2 md:grid-cols-3">
            {CERTIFICATES.map((cert, idx) => (
              <motion.button
                key={cert.title}
                type="button"
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.52, delay: idx * 0.055, ease: EDITORIAL_EASE }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onOpenLightbox(ALL_CERTIFICATES, idx)}
                className={`group flex h-[218px] cursor-pointer flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-[13px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340] ${CARD_HOVER_CLASS}`}
              >
                <div className="relative flex h-[152px] w-full items-center justify-center overflow-hidden rounded-[6px]">
                  <img
                    src={cert.src}
                    alt={cert.title}
                    className="max-h-full w-auto rounded-[4px] object-contain transition-transform duration-400 ease-out group-hover:scale-106"
                  />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#431426]/42 opacity-0 backdrop-blur-[1px] transition-opacity duration-250 group-hover:opacity-100">
                    <span className="inline-flex translate-y-1.5 items-center gap-1 rounded-full bg-[#fffcf8] px-3 py-1 text-[11px] font-semibold text-[#51192d] shadow-sm transition-transform duration-250 group-hover:translate-y-0">
                      <Expand className="size-3" /> View
                    </span>
                  </span>
                </div>
                <p className="mt-2.5 truncate text-[13px] font-semibold leading-[19px] text-[#2f1b22] transition-colors duration-200 group-hover:text-[#782340]">
                  {cert.title}
                </p>
              </motion.button>
            ))}
          </div>

          {/* Featured tall Palang Merah Indonesia card */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, delay: 0.14, ease: EDITORIAL_EASE }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onOpenLightbox(ALL_CERTIFICATES, ALL_CERTIFICATES.length - 1)}
            className={`group flex min-h-[455px] cursor-pointer flex-col justify-between rounded-[22px] border border-[#e8d3d4] bg-[#f2dfe3] p-[18px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340] ${CARD_HOVER_CLASS}`}
          >
            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-[8px]">
              <img
                src={FEATURED_CERTIFICATE.src}
                alt={FEATURED_CERTIFICATE.title}
                className="max-h-[358px] w-auto rounded-[6px] object-contain transition-transform duration-400 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#431426]/38 opacity-0 backdrop-blur-[1px] transition-opacity duration-250 group-hover:opacity-100">
                <span className="inline-flex translate-y-1.5 items-center gap-1 rounded-full bg-[#fffcf8] px-3.5 py-1.5 text-[12px] font-semibold text-[#51192d] shadow-sm transition-transform duration-250 group-hover:translate-y-0">
                  <Expand className="size-3.5" /> View award
                </span>
              </span>
            </div>
            <div className="pt-4">
              <p className="eyebrow text-[#782340]">RECOGNITION</p>
              <p className="mt-1.5 text-[15px] font-semibold leading-[20px] text-[#2f1b22] transition-colors duration-200 group-hover:text-[#782340]">
                {FEATURED_CERTIFICATE.title}
              </p>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
