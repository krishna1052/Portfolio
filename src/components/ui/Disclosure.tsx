import { Plus } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

interface DisclosureProps {
  title: string
  summary: string
  defaultOpen?: boolean
  children: ReactNode
}

export function Disclosure({ title, summary, defaultOpen = false, children }: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()

  return (
    <div className="border-t border-line">
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full items-start justify-between gap-6 py-5 text-left"
        >
          <span>
            <span className="block text-lg font-medium tracking-tight">{title}</span>
            <span className="mt-1 block text-muted">{summary}</span>
          </span>
          <Plus
            aria-hidden
            size={20}
            className={`mt-1 shrink-0 text-muted transition-transform duration-300 group-hover:text-text ${open ? 'rotate-45' : ''}`}
          />
        </button>
      </h4>
      <div id={panelId} className="disclosure" data-open={open}>
        <div>
          <div className="pb-7">{children}</div>
        </div>
      </div>
    </div>
  )
}
