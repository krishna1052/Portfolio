import { Download } from 'lucide-react'
import { person } from '../../content/person'

interface ResumeLinkProps {
  label?: string
  className?: string
}

export function ResumeLink({ label = 'Download resume', className = '' }: ResumeLinkProps) {
  return (
    <a
      href={`${import.meta.env.BASE_URL}${person.resume}`}
      download
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line-strong px-4 font-medium transition-colors hover:border-text ${className}`}
    >
      <Download aria-hidden size={16} />
      {label}
    </a>
  )
}
