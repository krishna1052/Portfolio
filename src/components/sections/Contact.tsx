import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { contact, person } from '../../content/person'
import { ExternalLink } from '../ui/ExternalLink'
import { ResumeLink } from '../ui/ResumeLink'
import { Reveal } from '../ui/Reveal'

const copyLabels = { idle: 'Copy email address', copied: 'Copied', failed: 'Couldn’t copy' }

function CopyEmail() {
  const [status, setStatus] = useState<keyof typeof copyLabels>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  const Icon = status === 'copied' ? Check : Copy
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line-strong px-4 font-medium transition-colors hover:border-text"
    >
      <Icon aria-hidden size={16} />
      <span aria-live="polite">{copyLabels[status]}</span>
    </button>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line pt-[clamp(5.5rem,12vw,11rem)]"
    >
      <div className="shell flex min-h-[75svh] flex-col justify-between gap-20">
        <Reveal>
          <h2 id="contact-title" className="max-w-xl text-heading">
            {contact.title}
          </h2>
          <p className="mt-3 text-lg text-muted">{contact.intro}</p>
          <a
            href={`mailto:${person.email}`}
            className="mt-12 block w-fit max-w-full border-b border-line-strong pb-2 text-[clamp(1.5rem,6.4vw,5.5rem)] font-medium leading-tight tracking-[-0.04em] transition-colors hover:border-accent hover:text-accent md:mt-16"
          >
            {person.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyEmail />
            <ResumeLink />
          </div>
        </Reveal>

        <div className="flex flex-col gap-x-10 gap-y-2 border-t border-line py-8 md:flex-row md:items-center">
          <a href={person.phone.href} className="link-line inline-flex min-h-11 items-center self-start">
            {person.phone.display}
          </a>
          <ExternalLink href={person.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={person.github}>GitHub</ExternalLink>
          <p className="flex min-h-11 items-center text-muted md:ml-auto">
            {person.name}, {person.location}, {person.country}
          </p>
        </div>
      </div>
    </section>
  )
}
