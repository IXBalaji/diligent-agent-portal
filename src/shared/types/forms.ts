export interface LoginCredentials {
  username: string
  password: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  agent: AgentInfo
}

export interface AgentInfo {
  id: string
  username: string
  companyName: string
  cmsCode: string
  email: string
}

export interface ApplicationTrackerSearch {
  dateOfBirth?: string
  enquiryNumber?: string
  agentCode: string
}

export interface ApplicationStatus {
  enquiryNumber: string
  applicantName: string
  status: string
  dateReceived: string
  lastUpdated: string
}

export interface ContactFormData {
  firstName: string
  surname: string
  company: string
  email: string
  telephone: string
  message: string
}

export interface AgentRegistrationData {
  companyName: string
  tradingName?: string
  contactFirstName: string
  contactSurname: string
  email: string
  telephone: string
  address: string
  postcode: string
  numberOfBranches?: number
  currentReferencer?: string
}
