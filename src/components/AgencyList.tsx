import { User } from 'lucide-react';
import { AgencyData } from '@/lib/data-processor';

interface AgencyListProps {
  agencies: AgencyData[];
  onSelectAgency: (agency: AgencyData) => void;
}

export default function AgencyList({ agencies, onSelectAgency }: AgencyListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {agencies.map((agency) => (
        <div key={agency.agencyName} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 uppercase">{agency.agencyName}</h3>
              <p className="text-xs text-gray-500 uppercase">{agency.omcName}</p>
            </div>
            <User className="text-gray-300" size={20} />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Stock</p>
              <p className="text-xl font-bold text-gray-900">{agency.currentStock.total}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Sales</p>
              <p className="text-xl font-bold text-gray-900">{agency.totalSales}</p>
            </div>
          </div>
          
          <button 
            onClick={() => onSelectAgency(agency)}
            className="w-full bg-[#2563eb] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            View Agency Details
          </button>
        </div>
      ))}
    </div>
  );
}
