import { leads, users, tenants, callLogs } from '../mocks/data';
import type { Lead, User, Tenant, CallLog, LeadStatus } from '../types';

const DELAY = 500; // Simulated latency

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  login: async (userId: string): Promise<User | undefined> => {
    await delay(DELAY);
    return users.find((u) => u.id === userId);
  },

  getTenants: async (): Promise<Tenant[]> => {
    await delay(DELAY);
    return tenants;
  },

  getUsers: async (): Promise<User[]> => {
    await delay(DELAY);
    return users;
  },

  getLeads: async (tenantId: string): Promise<Lead[]> => {
    await delay(DELAY);
    return leads.filter((l) => l.tenantId === tenantId);
  },

  updateLeadStatus: async (leadId: string, status: LeadStatus): Promise<Lead | undefined> => {
    await delay(DELAY);
    const lead = leads.find((l) => l.id === leadId);
    if (lead) {
      lead.status = status;
    }
    return lead;
  },

  getCallLogs: async (tenantId: string): Promise<CallLog[]> => {
    await delay(DELAY);
    return callLogs.filter((c) => c.tenantId === tenantId);
  },
};
