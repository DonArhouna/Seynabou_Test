import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  color?: "blue" | "orange" | "red" | "green" | "purple";
  size?: "small" | "medium" | "large";
}

const heightMap: Record<string, string> = {
  small: "h-[110px]",
  medium: "h-[140px]",
  large: "h-[170px]",
};

const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  value,
  color = "blue",
  size = "large",
}) => {
  const colorClasses: Record<string, string> = {
    blue: "from-blue-400 to-blue-600",
    orange: "from-yellow-400 to-orange-500",
    red: "from-red-400 to-red-600",
    green: "from-green-400 to-green-600",
    purple: "from-purple-400 to-purple-600",
  };

  const iconBgClasses: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    orange: "bg-yellow-100 text-yellow-600",
    red: "bg-red-100 text-red-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div
      className={`relative bg-white rounded-xl shadow-md p-6 flex flex-col justify-between ${heightMap[size]}`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <p className="text-lg font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${iconBgClasses[color]}`}>
          {icon}
        </div>
      </div>
      {/* 🔹 Épaisseur augmentée ici */}
      <div
        className={`absolute bottom-0 left-0 h-[8px] w-full rounded-b-xl bg-gradient-to-r ${colorClasses[color]}`}
      />
    </div>
  );
};

export default StatCard;
