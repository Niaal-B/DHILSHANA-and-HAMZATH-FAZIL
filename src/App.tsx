import Hero from './components/Hero'
import Message from './components/Message'
import Countdown from './components/Countdown'
import Details from './components/Details'
import ActionBar from './components/ActionBar'

export default function App() {
  return (
    <main className="flex min-h-full w-full items-center justify-center bg-[#e6e2d8] sm:p-6">
      <div className="relative h-[100dvh] w-full max-w-[400px] overflow-hidden bg-cream shadow-xl sm:h-[660px] sm:rounded-[6px]">
        <div className="h-full overflow-y-auto overscroll-contain">
          <Hero />
          <Message />
          <Countdown />
          <Details />
        </div>
        <div className="absolute inset-x-0 bottom-0 z-30">
          <ActionBar />
        </div>
      </div>
    </main>
  )
}
