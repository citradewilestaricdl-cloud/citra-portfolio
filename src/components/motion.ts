import type { Transition } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const GENTLE_SPRING: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
  mass: 0.9,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.18 as const,
};

export const CARD_HOVER_CLASS =
  'transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#d5afb7] hover:shadow-[0_16px_34px_-14px_rgba(81,25,45,0.16)]';

export const DARK_CARD_HOVER_CLASS =
  'transition-[transform,border-color,box-shadow] duration-400 ease-out hover:-translate-y-1 hover:border-[#f8d4d9]/45 hover:shadow-[0_22px_42px_-16px_rgba(67,20,38,0.42)]';
