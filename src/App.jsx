import { useState } from 'react'
import Features from './components/Features'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import GetStartedModal from './components/GetStartedModal'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Pricing from './components/Pricing'
import ProductShowcase from './components/ProductShowcase'
import Testimonials from './components/Testimonials'
import './App.css'

export default function App() {
  const [modalState, setModalState] = useState({
    open: false,
    mode: 'trial',
    plan: 'Growth',
    billing: 'Annual',
  })

  const handleOpenModal = ({
    mode = 'trial',
    plan = 'Growth',
    billing = 'Annual',
  } = {}) => {
    setModalState({
      open: true,
      mode,
      plan,
      billing,
    })
  }

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, open: false }))
  }

  const handleSwitchMode = (mode) => {
    setModalState((prev) => ({ ...prev, mode }))
  }

  return (
    <div className="nexora-app">
      <Navbar onOpenModal={handleOpenModal} />

      <main>
        <Hero onOpenModal={handleOpenModal} />
        <Features />
        <ProductShowcase onOpenModal={handleOpenModal} />
        <Testimonials />
        <Pricing onOpenModal={handleOpenModal} />
        <FinalCta onOpenModal={handleOpenModal} />
      </main>

      <Footer onOpenModal={handleOpenModal} />

      {modalState.open && (
        <GetStartedModal
          modalState={modalState}
          onClose={handleCloseModal}
          onSwitchMode={handleSwitchMode}
        />
      )}
    </div>
  )
}
