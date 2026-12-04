import { cn } from '@/lib/utils'

interface EightPointStarProps {
  className?: string
  strokeWidth?: number
  withCenter?: boolean
}

export function EightPointStar({ className, strokeWidth = 3, withCenter = true }: EightPointStarProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round">
        <rect x="22" y="22" width="56" height="56" />
        <rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" />
      </g>
      {withCenter && <circle cx="50" cy="50" r="9" fill="currentColor" />}
    </svg>
  )
}

export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex items-center justify-center gap-3', className)}>
      <span className="h-px w-12 bg-current opacity-40 sm:w-20" />
      <span className="size-1 rotate-45 bg-current opacity-60" />
      <EightPointStar className="size-5" />
      <span className="size-1 rotate-45 bg-current opacity-60" />
      <span className="h-px w-12 bg-current opacity-40 sm:w-20" />
    </div>
  )
}
