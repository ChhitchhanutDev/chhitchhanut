import { useEffect, useState } from 'react'

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Types `text` out one character at a time. Returns [shown, done]. */
export function useTypewriter(text, { speed = 28, delay = 300 } = {}) {
  // Reduced motion: start fully typed and never animate.
  const [count, setCount] = useState(() => (reduceMotion() ? text.length : 0))

  useEffect(() => {
    if (reduceMotion()) return
    let i = 0
    let timer = setTimeout(function tick() {
      i += 1
      setCount(i)
      if (i < text.length) timer = setTimeout(tick, speed)
    }, delay)
    return () => clearTimeout(timer)
  }, [text, speed, delay])

  return [text.slice(0, count), count >= text.length]
}
