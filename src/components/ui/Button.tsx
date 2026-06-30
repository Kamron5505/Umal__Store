import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-[family-name:var(--font-body)]',
  {
    variants: {
      variant: {
        primary:
          'bg-dark text-white hover:bg-dark/90 shadow-soft hover:shadow-medium active:scale-[0.98]',
        secondary:
          'bg-white text-dark border border-border hover:border-gold hover:bg-secondary-bg active:scale-[0.98]',
        gold: 'bg-gold text-white hover:bg-gold-hover shadow-soft hover:shadow-medium active:scale-[0.98] tracking-[0.1em]',
        ghost: 'text-text-muted hover:text-text hover:bg-secondary-bg',
        outline: 'bg-transparent border border-dark/40 text-dark hover:bg-dark hover:text-white tracking-[0.1em] uppercase',
        link: 'text-text-muted underline-offset-4 hover:underline hover:text-gold tracking-[0.1em] uppercase text-xs',
      },
      size: {
        sm: 'h-9 px-5 text-xs tracking-wider',
        md: 'h-11 px-7 text-sm',
        lg: 'h-13 px-10 text-sm',
        xl: 'h-14 px-12 text-sm',
        icon: 'h-10 w-10',
      },
      fullWidth: {
        true: 'w-full',
      },
      rounded: {
        true: 'rounded-full',
        false: 'rounded-none',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      rounded: false,
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, rounded, loading, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, fullWidth, rounded, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
