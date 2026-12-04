import type { Dhikr } from '@/lib/adhkar'
import { buildCopyText, toArabicDigits } from '@/lib/arabic'
import { CopyButton } from './copy-button'

export function DhikrCard({ dhikr }: { dhikr: Dhikr }) {
  const isQuran = dhikr.kind === 'quran'

  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-[0_8px_30px_-12px] hover:shadow-primary/15 sm:p-8">
      <div className="flex items-center gap-2 text-xs font-medium text-gold">
        <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
        <span>{isQuran ? 'من القرآن الكريم' : 'من السنة النبوية'}</span>
      </div>

      <p className="font-serif text-[1.375rem] leading-[2.15] text-pretty text-card-foreground sm:text-2xl sm:leading-[2.1]">
        <span className="text-gold" aria-hidden="true">
          {isQuran ? '﴿' : '«'}
        </span>
        {toArabicDigits(dhikr.text)}
        <span className="text-gold" aria-hidden="true">
          {isQuran ? '﴾' : '»'}
        </span>
      </p>

      {dhikr.note && (
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{toArabicDigits(dhikr.note)}</p>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <cite className="not-italic text-gold">{toArabicDigits(dhikr.source)}</cite>
          {dhikr.repeat && (
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {dhikr.repeat}
            </span>
          )}
        </div>
        <CopyButton text={buildCopyText(dhikr.text, dhikr.kind, dhikr.source)} />
      </footer>
    </article>
  )
}
