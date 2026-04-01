'use client';

import { useEffect, useState } from 'react';
import { LayoutDashboard } from 'lucide-react';
import { fetchLPGData, GlobalStats, AgencyData } from '@/lib/data-processor';
import DashboardSummary from '@/components/DashboardSummary';
import AgencyList from '@/components/AgencyList';
import AgencyDetails from '@/components/AgencyDetails';

export default function Home() {
  const [data, setData] = useState<GlobalStats | null>(null);
  const [selectedAgency, setSelectedAgency] = useState<AgencyData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const stats = await fetchLPGData();
      setData(stats);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">No data found</p>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">LPG District Brain</h1>
          <p className="text-gray-500 mt-1">Comprehensive analysis and dashboard for LPG agencies.</p>
        </div>
        
        <div className="mt-4 md:mt-0">
          <select 
            className="bg-white border border-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={selectedAgency?.agencyName || "All Agencies Dashboard"}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "All Agencies Dashboard") {
                setSelectedAgency(null);
              } else {
                const agency = data.agencies.find(a => a.agencyName === val);
                if (agency) setSelectedAgency(agency);
              }
            }}
          >
            <option>All Agencies Dashboard</option>
            {data.agencies.map(a => (
              <option key={a.agencyName}>{a.agencyName}</option>
            ))}
          </select>
        </div>
      </div>

      {selectedAgency ? (
        <AgencyDetails 
          agency={selectedAgency} 
          onBack={() => setSelectedAgency(null)} 
        />
      ) : (
        <div className="space-y-10 animate-in fade-in duration-500">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <LayoutDashboard size={20} className="text-gray-700" />
              <h2 className="text-xl font-bold text-gray-900">Consolidated Dashboard</h2>
            </div>
            
            <DashboardSummary 
              received={data.totalReceived}
              distributed={data.totalDistributed}
              stock={data.currentStock}
            />
          </div>

          <div className="grid grid-cols-1 gap-6">
            <AgencyList 
              agencies={data.agencies} 
              onSelectAgency={(agency) => setSelectedAgency(agency)} 
            />
          </div>
        </div>
      )}
    </main>
  );
}
