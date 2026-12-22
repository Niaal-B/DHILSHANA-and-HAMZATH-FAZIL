import { motion } from 'framer-motion'
import { hero } from '../data'
import { Sprig } from './Ornaments'

export default function Cover({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      className="absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-cream px-8 text-center"
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
    >
      <img
        src={hero.brushHero}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-cream/55" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-golddeep">
          Wedding Reception
        </p>
        <p className="mt-6 font-serif text-[31px] font-medium uppercase leading-none tracking-[0.1em] text-gold">
          {hero.groom}
        </p>
        <span className="my-2 block font-venue text-[22px] text-golddeep">{hero.joiner}</span>
        <p className="font-serif text-[31px] font-medium uppercase leading-none tracking-[0.1em] text-gold">
          {hero.bride}
        </p>

        <div className="mt-8"><Sprig /></div>

        <button
          type="button"
          onClick={onOpen}
          className="mt-8 rounded-full bg-sage px-7 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-cream shadow-md transition hover:bg-sagedeep active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          Open Invitation
        </button>
      </div>
    </motion.div>
  )
}
