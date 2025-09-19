import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Header } from "./components/header"
import { HeroSection } from "./components/hero-section"
import { ServicesSection } from "./components/services-section"
import { AboutSection } from "./components/about-section"
import { ContactSection } from "./components/contact-section"
import { Footer } from "./components/footer"
import { WhatsAppButton } from "./components/whatsapp-button"

function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Router>
      <div className="font-sans">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        <WhatsAppButton />
      </div>
    </Router>
  )
}

export default App
