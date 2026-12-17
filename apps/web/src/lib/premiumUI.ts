/**
 * Premium UI Components — IntelCore Design System
 *
 * Glassmorphism cards, gradient buttons, animated borders,
 * shimmer effects, and three.js integration helpers.
 */

// Glassmorphism utility
export const glassStyles = {
  base: 'backdrop-blur-xl bg-white/70 border border-white/20 shadow-[0_4px_24px_rgba(12,144,233,0.08)]',
  elevated: 'backdrop-blur-2xl bg-white/80 border border-white/30 shadow-[0_12px_48px_rgba(12,144,233,0.12)]',
  dark: 'backdrop-blur-xl bg-metallic-950/70 border border-metallic-700/30 shadow-[0_12px_48px_rgba(0,0,0,0.4)]',
  darkElevated: 'backdrop-blur-2xl bg-metallic-950/80 border border-metallic-600/40 shadow-[0_24px_64px_rgba(0,0,0,0.5)]',
}

// Gradient text utility
export const gradientText = {
  primary: 'bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 bg-clip-text text-transparent',
  premium: 'bg-gradient-to-r from-primary-500 via-primary-600 to-purple-600 bg-clip-text text-transparent',
  metallic: 'bg-gradient-to-r from-metallic-400 via-metallic-500 to-metallic-600 bg-clip-text text-transparent',
  success: 'bg-gradient-to-r from-success-500 to-emerald-600 bg-clip-text text-transparent',
}

// Premium shadow tokens
export const premiumShadows = {
  glow: 'shadow-[0_0_40px_rgba(12,144,233,0.15)]',
  glowStrong: 'shadow-[0_0_80px_rgba(12,144,233,0.25)]',
  innerGlow: 'shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(0,0,0,0.1)]',
  card: 'shadow-[0_4px_24px_rgba(12,144,233,0.08),0_1px_2px_rgba(12,144,233,0.04)]',
  cardHover: 'shadow-[0_12px_48px_rgba(12,144,233,0.16),0_4px_16px_rgba(12,144,233,0.08)]',
  floating: 'shadow-[0_24px_64px_rgba(12,144,233,0.12),0_8px_24px_rgba(12,144,233,0.06)]',
}

// Animation variants for framer-motion
export const motionVariants = {
  fadeIn: { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } },
  slideUp: { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } },
  slideDown: { hidden: { opacity: 0, y: -30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } },
  slideLeft: { hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } } },
  slideRight: { hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } } },
  scaleIn: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } } },
  staggerContainer: { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } },
  staggerItem: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } },
}

// Hover/tap animations for interactive elements
export const interactionVariants = {
  button: {
    whileHover: { scale: 1.02, y: -2, transition: { duration: 0.2 } },
    whileTap: { scale: 0.98, transition: { duration: 0.1 } },
  },
  card: {
    whileHover: { y: -8, transition: { duration: 0.3 }, boxShadow: '0 24px 64px rgba(12,144,233,0.16)' },
  },
  iconButton: {
    whileHover: { scale: 1.1, rotate: 3, transition: { duration: 0.2 } },
    whileTap: { scale: 0.95, transition: { duration: 0.1 } },
  },
  link: {
    whileHover: { x: 4, transition: { duration: 0.2 } },
  },
}

// Shimmer effect for loading states
export const shimmerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 1.5, repeat: Infinity, ease: 'linear' },
  },
}

export const shimmerKeyframes = [
  { backgroundPosition: '-200% 0' },
  { backgroundPosition: '200% 0' },
]

// Premium color palette extensions
export const premiumColors = {
  backgrounds: {
    primary: 'bg-gradient-to-br from-primary-50 via-white to-primary-100',
    dark: 'bg-gradient-to-br from-metallic-950 via-metallic-900 to-metallic-950',
    mesh: 'bg-gradient-mesh',
    radial: 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-50/50 via-transparent to-purple-50/50',
  },
  borders: {
    gradient: 'border border-transparent bg-gradient-to-r from-primary-400 to-primary-600 bg-[length:100%_2px] bg-[bottom] bg-no-repeat',
    glass: 'border border-white/20',
    glassDark: 'border border-metallic-700/30',
  },
}

// Reduced motion check
export const useReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default {
  glassStyles,
  gradientText,
  premiumShadows,
  motionVariants,
  interactionVariants,
  shimmerVariants,
  shimmerKeyframes,
  premiumColors,
  useReducedMotion,
}