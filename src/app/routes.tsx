import { Routes, Route } from 'react-router-dom'
import { PublicLayout } from '../shared/components/layout/PublicLayout'
import { InsightLayout } from '../shared/components/layout/InsightLayout'

// Public feature pages
import { HomePage } from '../features/public/pages/HomePage'
import { AboutPage } from '../features/public/pages/AboutPage'
import { LettingAgentInfoPage } from '../features/public/pages/LettingAgentInfoPage'
import { WhatMakesUsDifferentPage } from '../features/public/pages/WhatMakesUsDifferentPage'
import { LandlordsInfoPage } from '../features/public/pages/LandlordsInfoPage'
import { TenantsInfoPage } from '../features/public/pages/TenantsInfoPage'
import { LegalRentProtectionPage } from '../features/public/pages/LegalRentProtectionPage'
import { ContactPage } from '../features/public/pages/ContactPage'
import { PrivacyPolicyPage } from '../features/public/pages/PrivacyPolicyPage'
import { TermsConditionsPage } from '../features/public/pages/TermsConditionsPage'
import { CookiePolicyPage } from '../features/public/pages/CookiePolicyPage'
import { ComplaintsPage } from '../features/public/pages/ComplaintsPage'
import { NotFoundPage } from '../features/public/pages/NotFoundPage'

// Auth feature pages
import { AgentLoginPage } from '../features/auth/pages/AgentLoginPage'
import { AgentRegistrationPage } from '../features/auth/pages/AgentRegistrationPage'

// Application tracker feature
import { ApplicationTrackerPage } from '../features/application-tracker/pages/ApplicationTrackerPage'

// Insight feature pages
import { InsightHomePage } from '../features/insight/pages/InsightHomePage'
import { ApplicationsAwaitingPage } from '../features/applications-awaiting/pages/ApplicationsAwaitingPage'
import { IDValidationPage } from '../features/id-validation/pages/IDValidationPage'

// Property search feature
import { PropertySearchPage } from '../features/property-search/pages/PropertySearchPage'

// Property enquiry feature
import { NewPropertyEnquiryPage } from '../features/property-enquiry/pages/NewPropertyEnquiryPage'
import { AddApplicantPage } from '../features/property-enquiry/pages/AddApplicantPage'

// Basic check feature
import { FreeBasicCheckPage } from '../features/basic-check/pages/FreeBasicCheckPage'

// Documents feature
import { AddDocumentationPage } from '../features/documents/pages/AddDocumentationPage'
import { DocumentLibraryPage } from '../features/documents/pages/DocumentLibraryPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        {/* Public pages */}
        <Route index element={<HomePage />} />
        <Route path="about-diligent" element={<AboutPage />} />
        <Route path="letting-agent-information" element={<LettingAgentInfoPage />} />
        <Route path="what-makes-us-different" element={<WhatMakesUsDifferentPage />} />
        <Route path="landlords-information" element={<LandlordsInfoPage />} />
        <Route path="tenants-information" element={<TenantsInfoPage />} />
        <Route path="legal-rent-protection-policy-information" element={<LegalRentProtectionPage />} />
        <Route path="contact-us" element={<ContactPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-conditions" element={<TermsConditionsPage />} />
        <Route path="cookies-policy" element={<CookiePolicyPage />} />
        <Route path="complaints" element={<ComplaintsPage />} />

        {/* Auth */}
        <Route path="agent-login" element={<AgentLoginPage />} />
        <Route path="letting-agent-registration" element={<AgentRegistrationPage />} />

        {/* Application tracker */}
        <Route path="application-tracker" element={<ApplicationTrackerPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Insight (authenticated) pages */}
      <Route element={<InsightLayout />}>
        <Route path="insight-home" element={<InsightHomePage />} />
        <Route path="insight-property-search" element={<PropertySearchPage />} />
        <Route path="insight-new-property-enquiry" element={<NewPropertyEnquiryPage />} />
        <Route path="add-applicant-property-enquiry" element={<AddApplicantPage />} />
        <Route path="insight-application-awaiting-submission" element={<ApplicationsAwaitingPage />} />
        <Route path="insight-free-basic-check" element={<FreeBasicCheckPage />} />
        <Route path="add-documentation-to-applicants" element={<AddDocumentationPage />} />
        <Route path="i-d-validation" element={<IDValidationPage />} />
        <Route path="insight-document-library-new" element={<DocumentLibraryPage />} />
      </Route>
    </Routes>
  )
}
