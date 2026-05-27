import { Routes, Route } from 'react-router-dom'
import { PublicLayout } from './layouts/PublicLayout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { LettingAgentInfoPage } from './pages/LettingAgentInfoPage'
import { WhatMakesUsDifferentPage } from './pages/WhatMakesUsDifferentPage'
import { LandlordsInfoPage } from './pages/LandlordsInfoPage'
import { TenantsInfoPage } from './pages/TenantsInfoPage'
import { LegalRentProtectionPage } from './pages/LegalRentProtectionPage'
import { AgentLoginPage } from './pages/AgentLoginPage'
import { AgentRegistrationPage } from './pages/AgentRegistrationPage'
import { ApplicationTrackerPage } from './pages/ApplicationTrackerPage'
import { ContactPage } from './pages/ContactPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { TermsConditionsPage } from './pages/TermsConditionsPage'
import { CookiePolicyPage } from './pages/CookiePolicyPage'
import { ComplaintsPage } from './pages/ComplaintsPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about-diligent" element={<AboutPage />} />
        <Route path="letting-agent-information" element={<LettingAgentInfoPage />} />
        <Route path="what-makes-us-different" element={<WhatMakesUsDifferentPage />} />
        <Route path="landlords-information" element={<LandlordsInfoPage />} />
        <Route path="tenants-information" element={<TenantsInfoPage />} />
        <Route path="legal-rent-protection-policy-information" element={<LegalRentProtectionPage />} />
        <Route path="agent-login" element={<AgentLoginPage />} />
        <Route path="letting-agent-registration" element={<AgentRegistrationPage />} />
        <Route path="application-tracker" element={<ApplicationTrackerPage />} />
        <Route path="contact-us" element={<ContactPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-conditions" element={<TermsConditionsPage />} />
        <Route path="cookies-policy" element={<CookiePolicyPage />} />
        <Route path="complaints" element={<ComplaintsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
