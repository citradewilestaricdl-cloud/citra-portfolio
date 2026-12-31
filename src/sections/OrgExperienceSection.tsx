import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CARD_HOVER_CLASS, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';
import { ORG_EXPERIENCES, type LightboxItem } from '../data/portfolio';

interface OrgExperienceSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

export function OrgExperienceSection({ onOpenLightbox }: OrgExperienceSectionProps) {
  return (
    <section id="org-experience" className="wash-org relative w-full py-12 sm:py-14 lg:py-[42px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[72px]">
        <SectionHeader
          eyebrow="03  /  EXPERIENCE"
          title="Organization experience"
          subtitle="Partnerships, community engagement, and creative leadership."
        />

        <div className="mt-[28px] grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ORG_EXPERIENCES.map((org, idx) => {
            const galleryItems: LightboxItem[] = org.photos.map((p) => ({
              src: p.src,
              title: org.organization,
              subtitle: `${org.role} · ${org.period}`,
            }));

            return (
              <motion.article
                key={org.organization}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.62, delay: idx * 0.09, ease: EDITORIAL_EASE }}
                className={`flex min-h-[505px] flex-col rounded-[22px] border border-[#e8d3d4] bg-[#fffcf8] p-[22px] ${CARD_HOVER_CLASS}`}
              >
                <p className="eyebrow text-[#782340]">{org.period}</p>

                <h3 className="font-display mt-4 min-h-[62px] text-[25px] sm:text-[26px] leading-[31px] font-normal text-[#2f1b22]">
                  {org.organization}
                </h3>

                <p className="mt-3 text-[15px] font-semibold leading-[22px] text-[#782340]">
                  {org.role}
                </p>

                <ul className="mt-3.5 space-y-1 text-[14px] leading-[21px] text-[#2f1b22]">
                  {org.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-[#782340] shrink-0">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  {org.achievement && (
                    <motion.div
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.2 }}
                      className="mb-4 rounded-[9px] bg-[#f2dfe3] px-3 py-2.5"
                    >
                      <p className="text-[13px] font-semibold leading-[17px] text-[#782340]">
                        {org.achievement}
                      </p>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-3 gap-2">
                    {org.photos.map((photo, pIdx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => onOpenLightbox(galleryItems, pIdx)}
                        className="group relative aspect-[108/84] cursor-pointer overflow-hidden rounded-[8px] border border-[#e8d3d4] bg-[#f2dfe3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="size-full object-cover transition-transform duration-400 ease-out group-hover:scale-110"
                        />
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#431426]/38 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Expand className="size-3.5 text-[#fffcf8]" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
