import type { DhikrCategory } from '@/lib/adhkar'
import { countLabel, toArabicDigits } from '@/lib/arabic'
import { DhikrCard } from './dhikr-card'
import { EightPointStar } from './ornament'

export function DhikrSection({ category }: { category: DhikrCategory }) {
  const headingId = `${category.id}-heading`

  return (
    <section id={category.id} aria-labelledby={headingId} className="scroll-mt-20 flex flex-col gap-8">
      <header className="flex flex-col items-center gap-3 text-center">
        <EightPointStar className="size-7 text-gold" />
        <h2 id={headingId} className="font-serif text-3xl font-bold text-balance text-primary sm:text-4xl">
          {category.title}
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          {toArabicDigits(category.description)}
        </p>
        <span className="text-xs text-gold">{countLabel(category.items.length)}</span>
      </header>

      <div className="flex flex-col gap-5">
        {category.items.map((dhikr) => (
          <DhikrCard key={dhikr.id} dhikr={dhikr} />
        ))}
      </div>
    </section>
  )
}
