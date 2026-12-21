import { MapPin } from 'lucide-react'
import { details, hero, MAP_URL } from '../data'
import { Divider, Sprig } from './Ornaments'

export default function Details() {
  return (
    <section aria-label="Event details" className="relative overflow-hidden bg-cream px-7 pb-28 pt-8 text-center">
      <img
        src={hero.brushSoft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-60"
        style={{ transform: 'scaleY(-1)' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-cream/45" aria-hidden="true" />

      <div className="relative z-10">
        <Divider />
        <p className="mt-6 font-serif text-[24px] tracking-[0.04em] text-sagedeep">{details.day}</p>
        <p className="mt-1 font-serif text-[27px] tracking-[0.04em] text-gold">{details.date}</p>
        <p className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-taupe">{details.hijri}</p>

        <div className="mt-7"><Divider /></div>

        <h3 className="mt-8 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-ink">{details.venueLabel}</h3>
        <p className="mt-2 font-serif text-[18px] font-medium uppercase leading-6 tracking-[0.1em] text-gold">{details.venueName}</p>
        <address className="mt-3 space-y-1 not-italic">
          {details.venueAddress.map((l) => (
            <p key={l} className="font-serif text-[15px] leading-6 text-ink">{l}</p>
          ))}
        </address>
        <a
          href={MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-golddeep transition-colors hover:bg-gold/10"
        >
          <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          View location
        </a>

        <h3 className="mt-9 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-ink">{details.programmeLabel}</h3>
        <p className="mt-2 font-serif text-[17px] font-medium text-sagedeep">{details.programmeTime}</p>

        <div className="mt-6"><Sprig /></div>
      </div>
    </section>
  )
}
