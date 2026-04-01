import { Package, Truck, ShoppingCart } from 'lucide-react';

interface MetricCardProps {
  title: string;
  total: number;
  domestic: number;
  commercial: number;
  industrial: number;
  icon: React.ReactNode;
}

const MetricCard = ({ title, total, domestic, commercial, industrial, icon }: MetricCardProps) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
    <div className="flex flex-col items-center mb-4">
      <h3 className="text-sm font-bold text-gray-800 uppercase tracking-tight">{title}</h3>
      <div className="text-gray-400 mt-1">{icon}</div>
    </div>
    <div className="text-center">
      <div className="text-3xl font-bold text-gray-900">{total}</div>
      <div className="text-xs text-gray-500 mt-1">
        Domestic: {domestic}, Comm: {commercial}, Ind: {industrial}
      </div>
    </div>
  </div>
);

interface DashboardSummaryProps {
  received: { domestic: number; commercial: number; industrial: number; total: number };
  distributed: { domestic: number; commercial: number; industrial: number; total: number };
  stock: { domestic: number; commercial: number; industrial: number; total: number };
}

export default function DashboardSummary({ received, distributed, stock }: DashboardSummaryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <MetricCard
        title="Total Received"
        total={received.total}
        domestic={received.domestic}
        commercial={received.commercial}
        industrial={received.industrial}
        icon={<Package size={18} />}
      />
      <MetricCard
        title="Total Distributed"
        total={distributed.total}
        domestic={distributed.domestic}
        commercial={distributed.commercial}
        industrial={distributed.industrial}
        icon={<Truck size={18} />}
      />
      <MetricCard
        title="Current Stock"
        total={stock.total}
        domestic={stock.domestic}
        commercial={stock.commercial}
        industrial={stock.industrial}
        icon={<ShoppingCart size={18} />}
      />
    </div>
  );
}
