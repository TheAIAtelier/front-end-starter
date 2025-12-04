import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium rounded-xl',
          'transition-all duration-200 hover:scale-105 active:scale-95',
          'disabled:opacity-50 disabled:pointer-events-none',
          // Variants
          variant === 'primary' &&
            'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg shadow-violet-500/25',
          variant === 'secondary' &&
            'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20',
          variant === 'outline' && 'border border-white/30 hover:bg-white/10',
          // Sizes
          size === 'sm' && 'px-4 py-2 text-sm',
          size === 'md' && 'px-6 py-3 text-base',
          size === 'lg' && 'px-8 py-4 text-lg',
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
