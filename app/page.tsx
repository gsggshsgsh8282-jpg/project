import { categories } from '@/lib/adhkar'
import { BackToMain } from '@/components/back-to-main'
import { DhikrSection } from '@/components/dhikr-section'
import { Hero } from '@/components/hero'
import { SectionNav } from '@/components/section-nav'
import { SiteFooter } from '@/components/site-footer'
import { ToastProvider } from '@/components/toast-provider'

const navSections = categories.map(({ id, title }) => ({ id, title }))

export default function Home() {
  return (
    <ToastProvider>
      <Hero />
      <SectionNav sections={navSections} />
      <main id="adhkar" className="mx-auto flex w-full max-w-3xl scroll-mt-4 flex-col gap-24 px-4 py-16 sm:px-6 sm:py-24">
        {categories.map((category) => (
          <DhikrSection key={category.id} category={category} />
        ))}
        <p className="text-center text-xs leading-relaxed text-pretty text-muted-foreground">
          النصوص القرآنية بالرسم الإملائي مع التشكيل، وأرقام الأحاديث وفق الترقيم المتداول لكتب السنة.
        </p>
      </main>
      <SiteFooter />
      <BackToMain />
    </ToastProvider>
  )
}
