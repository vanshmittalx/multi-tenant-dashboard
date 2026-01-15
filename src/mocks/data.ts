import type { Tenant, User, Lead, CallLog } from '../types';

export const tenants: Tenant[] = [
  { id: 't1', name: 'Organization A' },
  { id: 't2', name: 'Organization B' },
];

export const users: User[] = [
  { id: 'u1', name: 'Alice Admin', email: 'alice@orga.com', role: 'Admin', tenantId: 't1' },
  { id: 'u2', name: 'Bob Agent', email: 'bob@orga.com', role: 'Agent', tenantId: 't1' },
  { id: 'u3', name: 'Charlie Admin', email: 'charlie@orgb.com', role: 'Admin', tenantId: 't2' },
  { id: 'u4', name: 'Dave Agent', email: 'dave@orgb.com', role: 'Agent', tenantId: 't2' },
];

export const leads: Lead[] = [
  // Org A Leads
  { id: 'l1', name: 'John Doe', phone: '555-0101', status: 'New', tenantId: 't1', createdAt: '2023-10-01T10:00:00Z' },
  { id: 'l2', name: 'Jane Smith', phone: '555-0102', status: 'Contacted', tenantId: 't1', createdAt: '2023-10-02T11:00:00Z' },
  { id: 'l3', name: 'Sam Wilson', phone: '555-0103', status: 'Closed', tenantId: 't1', createdAt: '2023-10-03T09:30:00Z' },
  // Org B Leads
  { id: 'l4', name: 'Emily Blunt', phone: '555-0201', status: 'New', tenantId: 't2', createdAt: '2023-10-05T14:00:00Z' },
  { id: 'l5', name: 'Jack Ryan', phone: '555-0202', status: 'Lost', tenantId: 't2', createdAt: '2023-10-06T16:20:00Z' },
];

export const callLogs: CallLog[] = [
  { id: 'c1', leadId: 'l2', leadName: 'Jane Smith', date: '2023-10-02T11:05:00Z', duration: 120, outcome: 'Interested', tenantId: 't1' },
  { id: 'c2', leadId: 'l3', leadName: 'Sam Wilson', date: '2023-10-03T09:35:00Z', duration: 300, outcome: 'Closed Deal', tenantId: 't1' },
  { id: 'c3', leadId: 'l5', leadName: 'Jack Ryan', date: '2023-10-06T16:25:00Z', duration: 60, outcome: 'Not Interested', tenantId: 't2' },
];
