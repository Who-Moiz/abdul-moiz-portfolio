'use client'

import { useEffect, useState } from 'react'

export function TypingText({
  phrases,
  className,
}: {
  phrases: string[]
  className?: string
}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[index % phrases.length]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1),
          )
        },
        deleting ? 40 : 75,
      )
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, index, phrases])

  return (
    <span className={className} aria-live="polite">
      <span className="text-gradient font-semibold">{text}</span>
      <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-brand-indigo" />
    </span>
  )
}
