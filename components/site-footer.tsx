import { OrnamentDivider } from './ornament'

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center gap-5 px-5 pt-8 pb-28 text-center sm:pb-14">
      <OrnamentDivider className="text-gold-soft" />
      <p className="font-serif text-base leading-loose text-balance text-gold-soft sm:text-lg">
        صَدَقَةٌ جَارِيَة، لَعَلَّهَا تَكُونُ نُورًا وَأَجْرًا لَا يَنْقَطِعُ
      </p>
    </footer>
  )
}
