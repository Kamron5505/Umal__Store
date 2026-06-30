import { cn } from '@/lib/utils'

interface BadgeProps {
  variant?: 'default' | 'new' | 'sale' | 'bestseller'
  children: React.ReactNode
  className?: string
}

const variantStyles = {
  default: 'bg-secondary-bg/80 text-text border border-border/40',
  new: 'bg-dark text-white border border-dark/50 tracking-[0.15em]',
  sale: 'bg-gold text-white border border-gold tracking-[0.15em]',
  bestseller: 'bg-terracotta text-white border border-terracotta/50 tracking-[0.15em]',
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-[10px] font-medium tracking-[0.15em] uppercase font-[family-name:var(--font-small)]',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
