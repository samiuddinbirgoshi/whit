import Header from './components/Header'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import HoldingsSection from './components/HoldingsSection'
import PortfolioSection from './components/PortfolioSection'
import HistorySection from './components/HistorySection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import Port from './components/Port'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <HoldingsSection />
        <Port/>
        
        {/* <HistorySection /> */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
