export interface AuthSession {
  userId: string;
  personaId: string;
  tenantId: string;
  tenantCode: string;
  tenantName: string;
  displayName: string;
  email: string;
  roleSummary: string;
  demoOnly: boolean;
  permissions: string[];
}

export interface DevAuthUser {
  displayName: string;
  email: string;
  password: string;
  tenantCode: string;
  tenantName: string;
  roleSummary: string;
  demoOnly: boolean;
}

export interface ForgotPasswordResult {
  message: string;
  temporaryPassword: string;
}

export interface RegisterCompanyPayload {
  companyLegalName: string;
  companyDbaName?: string;
  tenantCode: string;
  companyPhone: string;
  ownerFirstName: string;
  ownerLastName: string;
  ownerEmail: string;
  password: string;
}
