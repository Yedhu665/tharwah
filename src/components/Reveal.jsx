import { useEffect, useMemo, useRef, useState } from 'react'

export default function Reveal({ as: Tag = 'div', className = '', children }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  const classes = useMemo(() => {
    const base = `reveal ${className}`.trim()
    return isVisible ? `${base} is-visible` : base
  }, [className, isVisible])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // If user prefers reduced motion, show immediately.
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reduceMotion) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={classes}>
      {children}
    </Tag>
  )
}

