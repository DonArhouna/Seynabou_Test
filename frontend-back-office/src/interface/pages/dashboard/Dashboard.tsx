import { Users, Clock, FileText, Store } from "lucide-react";
import StatCard from "../../components/StatCard";
import TrafficChart from "../../components/charts/TrafficChart";
import TrafficSourceChart from "../../components/charts/TrafficSourceChart";
import PagesChart from "../../components/charts/PagesChart";


const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<Users />}
          title="Visiteurs uniques"
          value="7,234"
          subtitle="+12.5% vs mois dernier"
        />
        <StatCard
          icon={<Clock />}
          title="Temps moyen sur le site"
          value="3m 42s"
          subtitle="+12.5% vs mois dernier"
        />
        <StatCard
          icon={<FileText />}
          title="Pages vues par session"
          value="2.8"
          subtitle="+12.5% vs mois dernier"
        />
        <StatCard
          icon={<Store />}
          title="Boutiques actives"
          value="101"
          subtitle="+12.5% vs mois dernier"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TrafficChart />
        <PagesChart />
        <TrafficSourceChart />
      </div>
    </div>
  );
};

export default Dashboard;
