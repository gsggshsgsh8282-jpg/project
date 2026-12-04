'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useToast } from './toast-provider'

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Clipboard API can be blocked (e.g. inside iframes); fall through to the legacy path.
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '0'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  textarea.setSelectionRange(0, text.length)
  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  document.body.removeChild(textarea)
  return copied
}

interface CopyButtonProps {
  text: string
  label?: string
  variant?: 'surface' | 'inverse'
  className?: string
}

export function CopyButton({ text, label = 'نسخ الذكر', variant = 'surface', className }: CopyButtonProps) {
  const notify = useToast()
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    }
  }, [])

  async function handleCopy() {
    const ok = await writeToClipboard(text)
    if (!ok) {
      notify('تعذّر النسخ، يُرجى المحاولة مرة أخرى', 'error')
      return
    }
    notify('تم نسخ الذكر بنجاح')
    setCopied(true)
    if (resetTimer.current) clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setCopied(false), 1800)
  }

  const Icon = copied ? Check : Copy

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      className={cn(
        'inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
        variant === 'surface' &&
          'border border-border bg-background text-primary hover:border-primary/30 hover:bg-secondary focus-visible:outline-ring',
        variant === 'inverse' &&
          'border border-gold-soft/40 bg-primary-foreground/5 text-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline-gold-soft',
        className,
      )}
    >
      <Icon className={cn('size-4', copied && (variant === 'inverse' ? 'text-gold-soft' : 'text-gold'))} aria-hidden="true" />
      <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
    </button>
  )
}
