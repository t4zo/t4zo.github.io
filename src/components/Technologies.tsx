import { useMessages } from '../i18n/locale'

export function Technologies({
  items,
  className,
}: {
  items: string[]
  className: string
}) {
  return (
    <p
      className={`m-0 font-mono-label text-[var(--text-muted)] ${className}`}
    >
      <span className="visually-hidden">
        {useMessages().projects.technologies}:{' '}
      </span>
      {items.join(' · ')}
    </p>
  )
}
