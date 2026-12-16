import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  body,
  light = false,
}: {
  eyebrow: string
  title: string
  body?: string
  light?: boolean
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <span
        className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${
          light ? 'bg-white/10 text-orange-400' : 'bg-orange-50 text-orange-500'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {body && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-navy-100' : 'text-ink-soft'}`}>{body}</p>
      )}
    </Reveal>
  )
}
