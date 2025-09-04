import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  subtitle?: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, subtitle }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow flex items-center gap-4">
      <div className="text-3xl text-blue-500">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-semibold text-black">{value}</p>
        {subtitle && <p className="text-xs text-green-600">{subtitle}</p>}
      </div>
    </div>
  );
};

export default StatCard;
