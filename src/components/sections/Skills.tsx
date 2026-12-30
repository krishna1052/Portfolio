import { useState, type PointerEvent } from 'react'
import { skillGroups, workNames } from '../../content/skills'
import type { SkillGroup, WorkId } from '../../content/types'
import { Reveal } from '../ui/Reveal'
import { SkillLinks } from './SkillLinks'

type Selection = { kind: 'skill' | 'work'; id: string }

const allSkills = skillGroups.flatMap(({ skills }) => skills)
/** Projects sit between the two sides, so connecting lines never cross a label. */
const leftGroups = skillGroups.filter((_, index) => index % 2 === 0)
const rightGroups = skillGroups.filter((_, index) => index % 2 === 1)
const workEntries = Object.entries(workNames) as Array<[WorkId, string]>

export function Skills() {
  const [pinned, setPinned] = useState<Selection>({ kind: 'skill', id: 'graphs' })
  const [hovered, setHovered] = useState<Selection | null>(null)
  const current = hovered ?? pinned

  const skill = current.kind === 'skill' ? allSkills.find(({ id }) => id === current.id) : undefined
  const links = allSkills.flatMap(({ id, work }) =>
    work.filter((workId) => (skill ? id === skill.id : workId === current.id)).map((workId) => [id, workId] as const),
  )
  const activeSkills = new Set(skill ? [skill.id] : links.map(([id]) => id))
  const activeWork = new Set<string>(skill ? skill.work : [current.id])

  const selectable = (selection: Selection) => ({
    type: 'button' as const,
    'aria-pressed': pinned.kind === selection.kind && pinned.id === selection.id,
    onClick: () => setPinned(selection),
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === 'mouse') setHovered(selection)
    },
    onPointerLeave: () => setHovered(null),
  })

  const renderGroups = (groups: SkillGroup[]) =>
    groups.map((group) => (
      <div key={group.title}>
        <h3 className="mb-2 text-muted">{group.title}</h3>
        <ul>
          {group.skills.map(({ id, name }) => (
            <li key={id}>
              <button
                {...selectable({ kind: 'skill', id })}
                className={`min-h-11 text-left text-xl font-medium tracking-tight transition-colors ${
                  activeSkills.has(id) ? 'text-accent' : 'hover:text-accent'
                }`}
              >
                <span data-skill={id}>{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    ))

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-space border-t border-line">
      <div className="shell">
        <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="skills-title" className="text-title lg:col-span-7">
            Skills, and where I used them
          </h2>
          <p className="text-lg text-muted lg:col-span-4 lg:col-start-9">
            Select a skill to see the work behind it
            <span className="hidden lg:inline">, or a project to see what went into it</span>.
          </p>
        </Reveal>

        <div className="relative mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-12">
          <SkillLinks links={links} />
          <div className="space-y-10 lg:col-span-4">{renderGroups(leftGroups)}</div>

          <div className="hidden lg:col-span-4 lg:block">
            <h3 className="mb-2 text-muted">Projects and talks</h3>
            <ul>
              {workEntries.map(([id, name]) => (
                <li key={id}>
                  <button
                    {...selectable({ kind: 'work', id })}
                    data-work={id}
                    className={`min-h-12 w-full border-b py-2 pl-4 text-left transition-colors ${
                      activeWork.has(id) ? 'border-accent text-text' : 'border-line text-muted hover:text-text'
                    }`}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
            <p aria-live="polite" className="mt-7 min-h-20 pl-4 text-lg leading-relaxed">
              {skill ? (
                <>
                  <strong className="font-medium">{skill.name}.</strong>{' '}
                  <span className="text-muted">{skill.note}</span>
                </>
              ) : (
                <span className="text-muted">
                  Highlighted: what went into {workNames[current.id as WorkId]}.
                </span>
              )}
            </p>
          </div>

          <div className="space-y-10 lg:col-span-3 lg:col-start-10">{renderGroups(rightGroups)}</div>
        </div>

        {skill && (
          <div
            aria-live="polite"
            className="sticky bottom-3 z-10 mt-8 min-h-32 rounded-md border border-line-strong bg-raised p-4 lg:hidden"
          >
            <p>
              <strong className="font-medium">{skill.name}.</strong> <span className="text-muted">{skill.note}</span>
            </p>
            {skill.work.length > 0 && (
              <p className="mt-2 text-accent">{skill.work.map((id) => workNames[id]).join('; ')}</p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
