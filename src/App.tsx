import { Route, Routes } from "react-router-dom"
import { SiteLayout } from "@/components/site-layout"
import { Home } from "@/pages/home"
import { Privacy } from "@/pages/privacy"
import { Terms } from "@/pages/terms"
import { Contact } from "@/pages/contact"
import { Cookies } from "@/pages/cookies"
import { NichePage } from "@/pages/niche"
import { NotFound } from "@/pages/not-found"

function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/msp" element={<NichePage key="msp" nicheId="msp" />} />
        <Route path="/security" element={<NichePage key="security" nicheId="security" />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SiteLayout>
  )
}

export default App
