export type Role = 'Admin' | 'Agent';

export interface Tenant {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'Closed' | 'Lost';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  status: LeadStatus;
  tenantId: string;
  createdAt: string;
}

export interface CallLog {
  id: string;
  leadId: string;
  leadName: string;
  date: string;
  duration: number; // in seconds
  outcome: string;
  tenantId: string;
}
