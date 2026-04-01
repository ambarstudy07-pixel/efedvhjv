'use client';

import { AgencyData } from '@/lib/data-processor';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend 
} from 'recharts';
import { ArrowLeft } from 'lucide-react';

interface AgencyDetailsProps {
  agency: AgencyData;
  onBack: () => void;
}

export default function AgencyDetails({ agency, onBack }: AgencyDetailsProps) {
  // Prepare data for trends (Stock changes over time)
  const trendData = agency.history.map((entry, index) => {
    // For simplicity, let's just use index if dates are duplicate
    return {
      date: entry.dateOfEntry || `Day ${index + 1}`,
      stock: entry.startingStock + (entry.receivedDomestic + entry.receivedCommercial + entry.receivedIndustrial) - (entry.distributedDomestic + entry.distributedCommercial + entry.distributedIndustrial),
      received: entry.receivedDomestic + entry.receivedCommercial + entry.receivedIndustrial,
      distributed: entry.distributedDomestic + entry.distributedCommercial + entry.distributedIndustrial,
    };
  });

  return (
    <div className="space-y-6">
      <button 
        onClick={onBack}
        className="flex items-center text-[#2563eb] font-semibold text-sm hover:underline"
      >
        <ArrowLeft size={16} className="mr-2" />
        Back to Dashboard
      </button>

      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 uppercase mb-2">{agency.agencyName}</h2>
        <p className="text-gray-500 uppercase font-medium">{agency.omcName} - Detailed Analysis</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Stock Trend Chart */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Stock Trends</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="stock" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Daily Usage Chart */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Inflow vs Outflow</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="top" align="right" />
                  <Bar dataKey="received" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} name="Received" />
                  <Bar dataKey="distributed" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} name="Distributed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Stock Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <p className="text-xs text-gray-500 font-bold uppercase mb-1">Domestic (14.2 KG)</p>
              <p className="text-2xl font-bold text-gray-900">{agency.currentStock.domestic}</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <p className="text-xs text-gray-500 font-bold uppercase mb-1">Commercial (19 KG)</p>
              <p className="text-2xl font-bold text-gray-900">{agency.currentStock.commercial}</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <p className="text-xs text-gray-500 font-bold uppercase mb-1">Industrial (47.5 KG)</p>
              <p className="text-2xl font-bold text-gray-900">{agency.currentStock.industrial}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
