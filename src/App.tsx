import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cover from './components/Cover'
import Hero from './components/Hero'
import Message from './components/Message'
import Countdown from './components/Countdown'
import Details from './components/Details'
import ActionBar from './components/ActionBar'
import { useYouTubeAudio } from './hooks/useYouTubeAudio'
import { music } from './data'

export default function App() {
  const [opened, setOpened] = useState(false)
  const song = useYouTubeAudio(music.youtubeId, music.startSeconds)

  return (
    <main className="flex min-h-full w-full items-center justify-center bg-[#e6e2d8] sm:p-6">
      <div className="relative h-[100dvh] w-full max-w-[400px] overflow-hidden bg-cream shadow-xl sm:h-[660px] sm:rounded-[6px]">
        {opened && (
          <>
            <div className="h-full overflow-y-auto overscroll-contain">
              <Hero />
              <Message />
              <Countdown />
              <Details />
            </div>
            <div className="absolute inset-x-0 bottom-0 z-30">
              <ActionBar musicOn={song.playing} onToggleMusic={song.toggle} />
            </div>
          </>
        )}

        <AnimatePresence>
          {!opened && (
            <Cover
              onOpen={() => {
                song.play()
                setOpened(true)
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Hidden YouTube player for the background song */}
      <div
        ref={song.hostRef}
        className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
        aria-hidden="true"
      />
    </main>
  )
}
