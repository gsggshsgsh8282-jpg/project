'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BackToMain() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('main-dhikr')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      rootMargin: '-20% 0px 0px 0px',
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href="#main-dhikr"
      aria-label="العودة إلى الذكر الرئيسي"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        'fixed end-4 bottom-20 z-40 flex items-center gap-2 rounded-full bg-primary p-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:end-6 sm:bottom-8 sm:px-4',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <ArrowUp className="size-5 text-gold-soft sm:size-4" aria-hidden="true" />
      <span className="hidden sm:inline">الذكر الرئيسي</span>
    </a>
  )
}
