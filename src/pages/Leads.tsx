import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../hooks/useAuth';
import { mockApi } from '../services/mockApi';
import type { Lead, LeadStatus } from '../types';
import { Filter } from 'lucide-react';
import clsx from 'clsx';

const STATUS_COLORS: Record<LeadStatus, string> = {
  New: 'bg-blue-100 text-blue-800',
  Contacted: 'bg-yellow-100 text-yellow-800',
  Closed: 'bg-green-100 text-green-800',
  Lost: 'bg-gray-100 text-gray-800',
};

export const Leads: React.FC = () => {
  const { tenant, user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');

  useEffect(() => {
    const fetchLeads = async () => {
      if (!tenant) return;
      setIsLoading(true);
      try {
        const data = await mockApi.getLeads(tenant.id);
        setLeads(data);
      } catch (err) {
        console.error("Failed to fetch leads", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeads();
  }, [tenant]);

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => statusFilter === 'All' || lead.status === statusFilter);
  }, [leads, statusFilter]);

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    // Optimistic update
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
    await mockApi.updateLeadStatus(leadId, newStatus);
  };

  const isAdmin = user?.role === 'Admin';

  if (!tenant) return <div>Please select a tenant.</div>; // Should be handled by layout/context

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
          <p className="text-sm text-gray-500">Manage your sales leads for {tenant.name}</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-md border border-gray-200 shadow-sm">
           <Filter className="h-4 w-4 text-gray-400 ml-2" />
           <select
             value={statusFilter}
             onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'All')}
             className="border-none text-sm focus:ring-0 text-gray-700 bg-transparent"
           >
             <option value="All">All Statuses</option>
             <option value="New">New</option>
             <option value="Contacted">Contacted</option>
             <option value="Closed">Closed</option>
             <option value="Lost">Lost</option>
           </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
        {isLoading ? (
            <div className="p-8 text-center text-gray-500">Loading leads...</div>
        ) : filteredLeads.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No leads found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  {isAdmin && <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={clsx(
                        'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                        STATUS_COLORS[lead.status]
                      )}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {lead.phone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end gap-2">
                            {/* Simple inline status edit for Admin */}
                           {lead.status !== 'Closed' && lead.status !== 'Lost' && (
                               <button 
                                 onClick={() => handleStatusChange(lead.id, 'Closed')}
                                 className="text-green-600 hover:text-green-900 text-xs border border-green-200 px-2 py-1 rounded hover:bg-green-50"
                               >
                                 Mark Won
                               </button>
                           )}
                           {lead.status === 'New' && (
                                <button 
                                onClick={() => handleStatusChange(lead.id, 'Contacted')}
                                className="text-blue-600 hover:text-blue-900 text-xs border border-blue-200 px-2 py-1 rounded hover:bg-blue-50"
                              >
                                Contacted
                              </button>
                           )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leads; // Default export for lazy loading
