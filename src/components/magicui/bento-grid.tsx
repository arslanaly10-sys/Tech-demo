// Magic UI: Bento Grid (MIT, https://magicui.design/docs/components/bento-grid)
// Adapted: Sumeratech tokens, Phosphor icons, router links, no shadcn Button.
import { type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRightIcon, type Icon } from '@phosphor-icons/react'
import { cn } from '../../lib/utils'

interface BentoGridProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<'div'> {
  name: string
  className?: string
  background?: ReactNode
  Icon: Icon
  description: string
  href?: string
  cta?: string
}

export const BentoGrid = ({ children, className, ...props }: BentoGridProps) => (
  <div className={cn('grid w-full auto-rows-[minmax(18rem,auto)] grid-cols-1 gap-4 md:grid-cols-3', className)} {...props}>
    {children}
  </div>
)

export const BentoCard = ({ name, className, background, Icon, description, href, cta, ...props }: BentoCardProps) => (
  <div
    className={cn(
      'group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-ink-2 ring-1 ring-white/10',
      '[box-shadow:0_-20px_80px_-20px_#ffffff14_inset]',
      className,
    )}
    {...props}
  >
    <div className="absolute inset-0">{background}</div>
    <div className="relative z-10 flex flex-col gap-2 p-6 transition-transform duration-300 sm:p-7 lg:group-hover:-translate-y-8">
      <Icon size={36} weight="duotone" className="origin-left text-signal transition-transform duration-300 group-hover:scale-90" />
      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">{name}</h3>
      <p className="max-w-lg text-[15px] leading-relaxed text-white/60">{description}</p>
      {href && cta && (
        <Link to={href} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-signal lg:hidden">
          {cta}
          <ArrowRightIcon size={14} />
        </Link>
      )}
    </div>
    {href && cta && (
      <div className="absolute bottom-0 z-10 hidden w-full translate-y-8 p-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:p-7 lg:flex">
        <Link to={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-signal">
          {cta}
          <ArrowRightIcon size={14} />
        </Link>
      </div>
    )}
    <div className="pointer-events-none absolute inset-0 transition-colors duration-300 group-hover:bg-white/[0.02]" />
  </div>
)
