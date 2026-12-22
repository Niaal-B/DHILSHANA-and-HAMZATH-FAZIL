import { Calendar, MapPin, Music, Share2, VolumeX, type LucideIcon } from 'lucide-react'
import { CALENDAR_URL, MAP_URL } from '../data'

type Action = { label: string; Icon: LucideIcon; href?: string; onClick?: () => void; pressed?: boolean }

async function share() {
  const data = { title: 'Dhilshana & Hamzath Fazil · Wedding Reception', url: window.location.href }
  try {
    if (navigator.share) await navigator.share(data)
    else {
      await navigator.clipboard.writeText(data.url)
      alert('Invitation link copied')
    }
  } catch {
    /* user cancelled */
  }
}


const itemClass =
  'flex w-full flex-col items-center gap-1.5 rounded-lg py-1 text-cream/75 transition-colors hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-cream/70'

export default function ActionBar({ musicOn, onToggleMusic }: { musicOn: boolean; onToggleMusic: () => void }) {
  const actions: Action[] = [
    { label: 'Music', Icon: musicOn ? Music : VolumeX, onClick: onToggleMusic, pressed: musicOn },
    { label: 'Calendar', Icon: Calendar, href: CALENDAR_URL },
    { label: 'Map', Icon: MapPin, href: MAP_URL },
    { label: 'Share', Icon: Share2, onClick: share },
  ]

  return (
    <nav aria-label="Invitation actions" className="border-t border-gold/25 bg-sage px-2 pb-3 pt-3">
      <ul className="grid grid-cols-4">
        {actions.map(({ label, Icon, href, onClick, pressed }) => {
          const inner = (
            <>
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.3} aria-hidden="true" />
              <span className="font-sans text-[10px] font-normal uppercase tracking-[0.12em]">{label}</span>
            </>
          )
          return (
            <li key={label} className="flex">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={itemClass}>{inner}</a>
              ) : (
                <button type="button" onClick={onClick} aria-pressed={pressed} className={itemClass}>{inner}</button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
