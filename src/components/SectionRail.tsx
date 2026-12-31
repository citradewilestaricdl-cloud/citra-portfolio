import { motion } from 'framer-motion';
import { SECTION_ORDER } from '../data/portfolio';

interface SectionRailProps {
  activeSectionId: string;
}

export function SectionRail({ activeSectionId }: SectionRailProps) {
  const handleJump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label="Section quick navigation"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
    >
      {SECTION_ORDER.map((section) => {
        const isActive = section.id === activeSectionId;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => handleJump(section.id)}
            aria-label={`Jump to ${section.index} ${section.title}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex cursor-pointer items-center gap-2 rounded-full py-0.5 pl-2 pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#782340]"
          >
            <span
              className={`pointer-events-none whitespace-nowrap rounded-full border border-[#e8d3d4] bg-[#fffcf8]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#51192d] shadow-sm backdrop-blur-sm transition-all duration-200 ${
                isActive
                  ? 'translate-x-0 opacity-0 group-hover:opacity-100'
                  : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {section.index} · {section.title}
            </span>
            <span className="relative flex size-3.5 items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="activeSectionRing"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full border border-[#782340]/60 bg-[#782340]/15"
                />
              )}
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'size-2 bg-[#782340]'
                    : 'size-1.5 bg-[#782340]/35 group-hover:size-2 group-hover:bg-[#782340]/75'
                }`}
              />
            </span>
          </button>
        );
      })}
    </aside>
  );
}
