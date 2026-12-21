import { useEffect, useState } from 'react'
import { EVENT_START } from '../data'

function timeLeft() {
  const ms = Math.max(0, EVENT_START.getTime() - Date.now())
  const s = Math.floor(ms / 1000)
  return {
    Days: Math.floor(s / 86400),
    Hours: Math.floor((s % 86400) / 3600),
    Minutes: Math.floor((s % 3600) / 60),
    Seconds: s % 60,
  }
}

export default function Countdown() {
  const [left, setLeft] = useState(timeLeft)

  useEffect(() => {
    const id = setInterval(() => setLeft(timeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section aria-label="Countdown" className="relative bg-cream px-5 pb-12 pt-10 text-center">
      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-gold">Counting the days</p>
      <h2 className="mt-2 font-script text-[34px] leading-tight text-sagedeep">Until We Celebrate</h2>

      <div className="mx-auto mt-6 grid max-w-[330px] grid-cols-4 gap-2.5" role="timer" aria-live="off">
        {Object.entries(left).map(([label, value]) => (
          <div
            key={label}
            className="flex flex-col items-center rounded-b-md rounded-t-full border border-gold/20 bg-white/70 px-1 pb-3 pt-6 shadow-[0_1px_6px_rgba(156,122,46,0.06)]"
          >
            <span className="font-serif text-[27px] font-medium leading-none tabular-nums text-sagedeep">
              {String(value).padStart(2, '0')}
            </span>
            <span className="mt-2.5 font-sans text-[8px] font-medium uppercase tracking-[0.14em] text-gold">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
