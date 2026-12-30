import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link-line inline-flex min-h-11 items-center gap-1">
      {children}
      <ArrowUpRight aria-hidden size={16} className="text-muted" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
