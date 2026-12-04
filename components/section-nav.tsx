'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { EightPointStar } from './ornament'

interface SectionNavProps {
  sections: { id: string; title: string }[]
}

export function SectionNav({ sections }: SectionNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sections])

  useEffect(() => {
    if (!activeId || !scrollerRef.current) return
    const scroller = scrollerRef.current
    const chip = scroller.querySelector<HTMLElement>(`[data-section="${activeId}"]`)
    if (!chip) return
    const chipRect = chip.getBoundingClientRect()
    const scrollerRect = scroller.getBoundingClientRect()
    const delta = chipRect.left + chipRect.width / 2 - (scrollerRect.left + scrollerRect.width / 2)
    scroller.scrollBy({ left: delta, behavior: 'smooth' })
  }, [activeId])

  return (
    <nav aria-label="أقسام الأذكار" className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-3 sm:px-6">
        <a
          href="#main-dhikr"
          className="flex shrink-0 items-center gap-1.5 rounded-full py-2 ps-2 pe-3 text-sm font-medium text-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <EightPointStar className="size-4 text-gold" />
          <span className="hidden sm:inline">الذكر الرئيسي</span>
          <span className="sr-only sm:hidden">العودة إلى الذكر الرئيسي</span>
        </a>
        <span aria-hidden="true" className="h-5 w-px shrink-0 bg-border" />
        <div ref={scrollerRef} className="no-scrollbar flex flex-1 gap-1 overflow-x-auto py-3 [mask-image:linear-gradient(to_left,transparent,black_2.5rem)]">
          {sections.map((section) => {
            const isActive = section.id === activeId
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                data-section={section.id}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-ring',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-primary',
                )}
              >
                {section.title}
              </a>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
