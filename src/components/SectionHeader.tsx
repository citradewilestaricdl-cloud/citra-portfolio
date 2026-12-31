import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from './motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="w-full">
      <motion.p
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="eyebrow text-[#782340]"
      >
        {eyebrow}
      </motion.p>

      <div className="mt-[10px] overflow-hidden pb-1">
        <motion.h2
          initial={{ opacity: 0, y: '65%' }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.72, delay: 0.05, ease: EDITORIAL_EASE }}
          className="font-display text-[clamp(2.35rem,4.8vw,3.8125rem)] leading-[1.18] sm:leading-[1.24] font-normal text-[#51192d]"
        >
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.58, delay: 0.14, ease: EDITORIAL_EASE }}
          className="mt-[4px] max-w-[900px] text-[15px] sm:text-[17px] leading-[1.45] text-[#665058]"
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0, opacity: 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
        className={`h-px w-full origin-left bg-[#e8d3d4] ${subtitle ? 'mt-[18px]' : 'mt-[26px]'}`}
      />
    </div>
  );
}
