import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  center?: boolean
  light?: boolean
  className?: string
}

export function SectionHeading({ title, subtitle, center = false, light = false, className }: SectionHeadingProps) {
  return (
    <div className={cn('space-y-4 mb-14', center && 'text-center', className)}>
      {subtitle && (
        <div className={cn('flex items-center gap-3 mb-1', center && 'justify-center')}>
          <span className="w-6 h-[1px] bg-gold/60" />
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold/70 font-[family-name:var(--font-small)] font-medium">
            {subtitle}
          </span>
          <span className="w-6 h-[1px] bg-gold/60" />
        </div>
      )}
      <h2
        className={cn(
          'text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading-alt)]',
          light ? 'text-white' : 'text-text',
          subtitle ? 'mt-2' : '',
          'font-light italic'
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          'w-10 h-[1px] mt-5 bg-gold',
          center ? 'mx-auto' : ''
        )}
      />
    </div>
  )
}
