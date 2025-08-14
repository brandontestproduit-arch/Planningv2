import { createClient } from "@/lib/supabase/server";
import { StatCard } from "@/components/dashboard/stat-card";
import { StatusPieChart } from "@/components/dashboard/status-pie-chart";

async function getDashboardData() {
  const supabase = createClient();

  const { data: statusData, error: statusError } = await supabase.rpc('get_status_distribution');
  const { data: typeData, error: typeError } = await supabase.rpc('get_type_distribution');
  const { data: priorityData, error: priorityError } = await supabase.rpc('get_priority_distribution');

  if (statusError || typeError || priorityError) {
    console.error("Error fetching dashboard data:", { statusError, typeError, priorityError });
  }

  const totalVideos = statusData?.reduce((acc, item) => acc + item.count, 0) || 0;
  const videosOk = statusData?.find(d => d.status === 'OK')?.count || 0;

  return {
    statusData: statusData || [],
    typeData: typeData || [],
    priorityData: priorityData || [],
    totalVideos,
    videosOk,
    completionPercentage: totalVideos > 0 ? (videosOk / totalVideos) * 100 : 0,
  };
}

export default async function DashboardPage() {
  const { statusData, totalVideos, videosOk, completionPercentage } = await getDashboardData();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Vidéos totales" value={totalVideos} />
        <StatCard title="Vidéos terminées (OK)" value={videosOk} />
        <StatCard title="Taux d'achèvement" value={`${completionPercentage.toFixed(1)}%`} />
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Répartition par Statut</h2>
        <div className="h-80">
          <StatusPieChart data={statusData} />
        </div>
      </div>
    </div>
  );
}
