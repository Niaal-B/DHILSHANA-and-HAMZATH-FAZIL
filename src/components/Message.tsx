import { hero, message } from '../data'
import { Divider } from './Ornaments'

export default function Message() {
  return (
    <section aria-label="Invitation message" className="relative overflow-hidden bg-cream px-7 pb-10 pt-12 text-center">
      <img
        src={hero.brushSoft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-60"
      />
      <div className="pointer-events-none absolute inset-0 bg-cream/45" aria-hidden="true" />

      <div className="relative z-10">
        <p dir="rtl" lang="ar" className="font-serif text-[19px] text-golddeep">{message.bismillah}</p>
        <div className="mt-3 space-y-0.5">
          {message.gratitude.map((l) => (
            <p key={l} className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-ink">{l}</p>
          ))}
        </div>

        <div className="mt-7"><Divider /></div>

        <div className="mt-8 space-y-1">
          {message.lines.map((l) => (
            <p key={l} className="font-serif text-[15px] leading-6 text-ink">{l}</p>
          ))}
        </div>

        <h2 className="mt-8 font-serif text-[21px] font-medium uppercase leading-8 tracking-[0.08em] text-gold">
          {message.groom}
        </h2>
        <p className="mt-1 font-sans text-[10px] font-medium uppercase leading-5 tracking-[0.12em] text-ink">
          {message.groomParents}
        </p>

        <span aria-hidden="true" className="my-3 block font-venue text-[20px] text-golddeep">and</span>

        <h2 className="font-serif text-[21px] font-medium uppercase leading-8 tracking-[0.08em] text-gold">
          {message.bride}
        </h2>
        <p className="mt-1 font-sans text-[10px] font-medium uppercase leading-5 tracking-[0.12em] text-ink">
          {message.brideParents}
        </p>
      </div>
    </section>
  )
}
