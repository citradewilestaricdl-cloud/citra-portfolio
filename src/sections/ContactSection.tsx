import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Copy } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/portfolio';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../components/motion';

interface ContactSectionProps {
  onCopy: (label: string, value: string) => void;
}

const CONTACT_ROWS = [
  {
    label: 'EMAIL',
    value: EXTERNAL_LINKS.email,
    href: EXTERNAL_LINKS.emailHref,
    copyable: true,
    external: false,
  },
  {
    label: 'PHONE',
    value: EXTERNAL_LINKS.phone,
    href: EXTERNAL_LINKS.whatsappHref,
    copyable: true,
    external: true,
  },
  {
    label: 'LINKEDIN',
    value: EXTERNAL_LINKS.linkedinLabel,
    href: EXTERNAL_LINKS.linkedinHref,
    copyable: false,
    external: true,
  },
  {
    label: 'INSTAGRAM',
    value: EXTERNAL_LINKS.instagramLabel,
    href: EXTERNAL_LINKS.instagramHref,
    copyable: false,
    external: true,
  },
];

export function ContactSection({ onCopy }: ContactSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });
  const haloOuterY = useTransform(scrollYProgress, [0, 1], [20, -14]);
  const haloInnerY = useTransform(scrollYProgress, [0, 1], [-14, 12]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [18, 0]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section id="contact" ref={ref} className="wash-contact relative w-full overflow-x-clip">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_476px] lg:gap-12 lg:px-[72px] lg:py-[52px] lg:min-h-[700px]">
          {/* Left contact details */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="eyebrow text-[#782340]"
            >
              10 &nbsp;/&nbsp; CONTACT
            </motion.p>

            <div className="mt-3 overflow-hidden pb-2">
              <motion.h2
                initial={{ opacity: 0, y: '70%' }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.78, delay: 0.06, ease: EDITORIAL_EASE }}
                className="font-display text-[clamp(3.1rem,7.6vw,6.0625rem)] leading-[1.1] font-normal text-[#51192d]"
              >
                Let’s connect
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.58, delay: 0.14, ease: EDITORIAL_EASE }}
              className="mt-2 text-[17px] sm:text-[19px] leading-[1.5] text-[#665058]"
            >
              Thanks for exploring my portfolio.
            </motion.p>

            <div className="mt-9 max-w-[582px] border-t border-[#e8d3d4]">
              {CONTACT_ROWS.map((row, idx) => (
                <motion.div
                  key={row.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.48, delay: 0.08 * idx, ease: EDITORIAL_EASE }}
                  className="group relative flex items-center justify-between gap-3 border-b border-[#e8d3d4] py-3.5 px-2 -mx-2 rounded-[10px] transition-all duration-250 hover:bg-[#f2dfe3]/70 hover:pl-3.5"
                >
                  <a
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noopener noreferrer' : undefined}
                    className="min-w-0 flex-1"
                  >
                    <span className="eyebrow block text-[#782340]">{row.label}</span>
                    <span className="mt-1 block truncate text-[15px] sm:text-[16px] font-semibold leading-[23px] text-[#2f1b22] transition-colors group-hover:text-[#51192d]">
                      {row.value}
                    </span>
                  </a>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {row.copyable && (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.88 }}
                        onClick={() => onCopy(row.label, row.value)}
                        aria-label={`Copy ${row.label.toLowerCase()}`}
                        title={`Copy ${row.label.toLowerCase()}`}
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full text-[#782340] opacity-75 transition-all hover:bg-[#e5cbd1] hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
                      >
                        <Copy className="size-3.5" />
                      </motion.button>
                    )}
                    <a
                      href={row.href}
                      target={row.external ? '_blank' : undefined}
                      rel={row.external ? 'noopener noreferrer' : undefined}
                      aria-label={`Open ${row.label.toLowerCase()}`}
                      className="flex size-8 items-center justify-center text-[#782340] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                    >
                      <ArrowUpRight className="size-[18px]" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right dark wine closing portrait card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
            className="group relative mx-auto w-full max-w-[476px] aspect-[476/595] overflow-hidden rounded-[22px] border border-[#e8d3d4] bg-[#50182b] transition-shadow duration-500 hover:shadow-[0_24px_48px_-18px_rgba(80,24,43,0.45)]"
          >
            <p className="eyebrow relative z-20 px-6 pt-6 text-[#f8d4d9]">CITRA DEWI LESTARI</p>

            <motion.div
              style={{ y: haloOuterY }}
              className="pointer-events-none absolute left-[10%] top-[15.6%] w-[79%] select-none"
            >
              <motion.img
                src="/assets/svg/contact-halo-outer.svg"
                alt=""
                aria-hidden="true"
                animate={{ scale: [1, 1.038, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut' }}
                className="block w-full h-auto"
              />
            </motion.div>

            <motion.div
              style={{ y: haloInnerY }}
              className="pointer-events-none absolute left-[16.2%] top-[20.5%] w-[66.8%] select-none"
            >
              <motion.img
                src="/assets/svg/contact-halo-inner.svg"
                alt=""
                aria-hidden="true"
                animate={{ scale: [1, 0.96, 1], opacity: [0.95, 0.78, 0.95] }}
                transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                className="block w-full h-auto"
              />
            </motion.div>

            <motion.img
              style={{ y: portraitY }}
              src="/assets/portrait-contact.png"
              alt="Citra Dewi Lestari closing portrait"
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[78.3%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom select-none transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>
      </section>

      {/* Unified editorial closing footer */}
      <footer className="border-t border-[#e5cbd1] bg-[#f3e3e6]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-[72px]">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#613348]">
            11 / 11 &nbsp;&nbsp;·&nbsp;&nbsp; CITRA DEWI LESTARI
          </p>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToTop}
            className="group relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-[20px] bg-[#782340] px-4 py-2.5 text-[14px] font-semibold text-[#fff6ef] transition-[background-color,box-shadow] duration-300 hover:bg-[#51192d] hover:shadow-[0_10px_20px_rgba(120,35,64,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#51192d] focus-visible:ring-offset-2"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative z-10">Back to home</span>
            <ArrowUp className="relative z-10 size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>
      </footer>
    </>
  );
}
