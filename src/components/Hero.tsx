import { motion, type Variants } from 'framer-motion'
import { hero } from '../data'
import { Sprig } from './Ornaments'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

const anim = (i: number) => ({ variants: fadeUp, initial: 'hidden', animate: 'show', custom: i })

export default function Hero() {
  return (
    <section
      aria-label="Wedding announcement"
      className="relative flex w-full shrink-0 flex-col overflow-hidden bg-cream"
      style={{ minHeight: '100%' }}
    >
      <img
        src={hero.brushHero}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-cream/55" aria-hidden="true" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-8 pb-[80px] pt-8 text-center">
        <motion.p
          {...anim(0)}
          className="font-sans text-[10px] font-semibold uppercase leading-[2] tracking-[0.3em] text-golddeep"
        >
          {hero.eyebrow.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </motion.p>

        <motion.h1
          {...anim(1)}
          className="mt-6 font-serif text-[31px] font-medium uppercase leading-none tracking-[0.1em] text-gold"
        >
          {hero.groom}
        </motion.h1>
        <motion.span
          {...anim(2)}
          aria-hidden="true"
          className="my-2 block font-venue text-[22px] text-golddeep"
        >
          {hero.joiner}
        </motion.span>
        <motion.h2
          {...anim(3)}
          className="font-serif text-[31px] font-medium uppercase leading-[1.1] tracking-[0.1em] text-gold"
        >
          {hero.bride}
        </motion.h2>

        <motion.p
          {...anim(4)}
          className="mt-7 font-sans text-[10px] font-medium uppercase leading-[2] tracking-[0.16em] text-ink"
        >
          {hero.inviteLines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </motion.p>

        <motion.div {...anim(5)} className="mt-7 grid w-full max-w-[270px] grid-cols-3 items-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-ink">{hero.day}</p>
          <div className="border-x border-gold/40 px-2">
            <p className="font-serif text-[32px] font-medium leading-none text-gold">{hero.dateNumber}</p>
            <p className="mt-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.12em] text-ink">{hero.dateMonth}</p>
            <p className="font-sans text-[9px] font-medium uppercase tracking-[0.12em] text-ink">{hero.dateYear}</p>
          </div>
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-ink">{hero.timeLabel}</p>
            <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.08em] text-ink">{hero.time}</p>
          </div>
        </motion.div>

        <motion.div {...anim(6)} className="mt-7">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-ink">{hero.venueLabel}</p>
          <p className="mt-2 font-serif text-[17px] font-medium uppercase tracking-[0.12em] text-gold">{hero.venue}</p>
          <address className="mt-2 not-italic">
            {hero.addressLines.map((l) => (
              <p key={l} className="font-sans text-[9px] font-medium uppercase leading-[1.9] tracking-[0.14em] text-ink">
                {l}
              </p>
            ))}
          </address>
        </motion.div>

        <motion.div {...anim(7)} className="mt-5">
          <Sprig />
        </motion.div>
      </div>
    </section>
  )
}
