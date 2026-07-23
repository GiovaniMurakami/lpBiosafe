import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Problems from './components/Problems'
import Services from './components/Services'
import Differentials from './components/Differentials'
import About from './components/About'
import CtaBanner from './components/CtaBanner'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import PrivacyModal from './components/PrivacyModal'
import { WHATSAPP_URL } from './data'
import Icon from './components/Icon'
import './App.css'

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Differentials />
        <About />
        <CtaBanner />
        <ContactForm onOpenPrivacy={() => setPrivacyOpen(true)} />
      </main>
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      <a
        className="whatsapp-float"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <Icon name="whatsapp" size={26} />
      </a>
    </>
  )
}
