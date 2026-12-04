import { ChevronDown } from 'lucide-react'
import { mainDhikr } from '@/lib/adhkar'
import { buildCopyText, toArabicDigits } from '@/lib/arabic'
import { CopyButton } from './copy-button'
import { EightPointStar, OrnamentDivider } from './ornament'

export function Hero() {
  return (
    <section
      id="main-dhikr"
      aria-labelledby="main-dhikr-text"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-primary text-primary-foreground"
    >
      <div
        aria-hidden="true"
        className="pattern-girih absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_75%)]"
      />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
        <EightPointStar className="animate-slow-turn size-[34rem] text-gold-soft/10 sm:size-[46rem]" />
      </div>

      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#main-dhikr" className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft">
          <EightPointStar className="size-6 text-gold-soft" />
          <span className="font-serif text-2xl font-bold">سَكِينَة</span>
        </a>
        <a
          href="#adhkar"
          className="rounded-full border border-primary-foreground/20 px-4 py-2 text-sm transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft"
        >
          أقسام الأذكار
        </a>
      </header>

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-8 px-5 pb-16 text-center sm:px-8">
        <p className="animate-rise text-sm tracking-wide text-gold-soft [animation-delay:100ms]">دَعْوَةُ ذِي النُّونِ عليه السلام</p>

        <h1
          id="main-dhikr-text"
          className="animate-rise font-serif text-[2.1rem] leading-[1.9] font-bold text-balance sm:text-5xl sm:leading-[1.8] lg:text-6xl lg:leading-[1.7] [animation-delay:250ms]"
        >
          <span className="text-gold-soft">﴿</span>
          {mainDhikr.text}
          <span className="text-gold-soft">﴾</span>
        </h1>

        <p className="animate-rise text-sm text-primary-foreground/70 [animation-delay:400ms]">
          {toArabicDigits(mainDhikr.source)}
        </p>

        <OrnamentDivider className="animate-rise text-gold-soft [animation-delay:500ms]" />

        <figure className="animate-rise flex max-w-2xl flex-col gap-3 [animation-delay:600ms]">
          <blockquote className="font-serif text-lg leading-loose text-pretty text-primary-foreground/85 sm:text-xl">
            {'«'}
            {mainDhikr.hadith}
            {'»'}
          </blockquote>
          <figcaption className="text-sm text-gold-soft">{toArabicDigits(mainDhikr.hadithSource)}</figcaption>
        </figure>

        <div className="animate-rise flex flex-wrap items-center justify-center gap-3 [animation-delay:750ms]">
          <CopyButton
            variant="inverse"
            label="نسخ الذكر الرئيسي"
            text={buildCopyText(mainDhikr.text, 'quran', mainDhikr.source)}
          />
          <a
            href="#adhkar"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-gold-soft px-5 text-sm font-medium text-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft"
          >
            تصفّح الأذكار
            <ChevronDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
