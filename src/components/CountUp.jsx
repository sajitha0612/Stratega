import { useEffect, useState } from 'react'

export default function CountUp({ value, duration = 1200, decimals = 0, suffix = '', prefix = '', showSign = true }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let start = null
    let raf
    const from = 0
    const to = value

    function step(timestamp) {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(from + (to - from) * eased)
      if (progress < 1) {
        raf = requestAnimationFrame(step)
      } else {
        setDisplay(to)
      }
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])

  const formatted = display.toFixed(decimals)

  return (
    <span>
      {prefix}
      {showSign && value >= 0 ? '+' : ''}
      {formatted}
      {suffix}
    </span>
  )
}
