import { Header } from './components/header/Header'
import { HeroSection } from './components/hero/HeroSection'

export default function App() {
  return (
    <div className="min-h-dvh bg-canvas text-fg">
      <Header />
      <main>
        <HeroSection />
      </main>
    </div>
  )
}
