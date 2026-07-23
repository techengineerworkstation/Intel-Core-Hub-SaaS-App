import { forwardRef, ReactNode } from 'react'
import { clsx } from 'clsx'
import { motion, HTMLMotionProps } from 'framer-motion'

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  variant?: 'default' | 'glass' | 'gradient' | 'outlined'
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
  children?: ReactNode
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      hover = false,
      padding = 'md',
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      default: 'bg-white shadow-metallic border border-metallic-100',
      glass: 'bg-white/80 backdrop-blur-xl shadow-glass border border-white/30',
      gradient: 'bg-gradient-to-br from-primary-50 to-white border border-primary-100',
      outlined: 'bg-white border-2 border-metallic-200',
    }

    const paddings = {
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    }

    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
        className={clsx(
          'rounded-2xl transition-all duration-300',
          variants[variant],
          paddings[padding],
          hover && 'cursor-pointer hover:shadow-metallic-lg',
          className
        )}
        {...(props as any)}
      >
        {children}
      </motion.div>
    )
  }
)

Card.displayName = 'Card'
