import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      {/* Content rides above the fixed reveal-footer (z-0). Solid bg so the
          footer never shows through section margins/gaps mid-page. */}
      <main id="main" className="relative z-10 bg-brand-deep">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Placeholder title="Start Your Order" />} />
          <Route path="/locations" element={<Placeholder title="Locations" />} />
          <Route path="/catering" element={<Placeholder title="Catering" />} />
          <Route path="/gift-cards" element={<Placeholder title="Gift Cards" />} />
          <Route path="/franchise" element={<Placeholder title="Own An Angry Crab Shack" />} />
          <Route path="/about" element={<Placeholder title="Our Story" />} />
          <Route path="/events" element={<Placeholder title="Plan Your Event" />} />
          <Route path="/reviews" element={<Placeholder title="Guest Reviews" />} />
          <Route path="/blog" element={<Placeholder title="Blog" />} />
          <Route path="/press" element={<Placeholder title="Press" />} />
          <Route path="/partners" element={<Placeholder title="Partners" />} />
          <Route
            path="*"
            element={
              <Placeholder title="404 — Crab Got Away" blurb="That page scuttled off. Let's get you back to the boil." />
            }
          />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
