import type { DhikrKind } from './adhkar'

const ARABIC_INDIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']

export function toArabicDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => ARABIC_INDIC_DIGITS[Number(digit)])
}

export function countLabel(count: number): string {
  if (count === 1) return 'ذكرٌ واحد'
  if (count === 2) return 'ذكران'
  const word = count >= 3 && count <= 10 ? 'أذكار' : 'ذكرًا'
  return `${toArabicDigits(count)} ${word}`
}

export function wrapText(text: string, kind: DhikrKind): string {
  return kind === 'quran' ? `﴿${text}﴾` : `«${text}»`
}

export function buildCopyText(text: string, kind: DhikrKind, source: string): string {
  return `${wrapText(toArabicDigits(text), kind)}\n\n${toArabicDigits(source)}`
}
