import { createClient } from "@/lib/supabase/server";
import { Video } from "@/lib/types";
import { KanbanBoard } from "@/components/kanban-board";

async function getData(): Promise<Video[]> {
  const supabase = createClient();
  // Order by updated_at to show recently moved cards first within columns
  const { data, error } = await supabase.from("planning_videos").select().order('updated_at', { ascending: false });

  if (error) {
    console.error("Error fetching data:", error);
    return [];
  }
  return data as Video[];
}

export default async function KanbanPage() {
  const data = await getData();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Kanban</h1>
      <KanbanBoard initialData={data} />
    </div>
  );
}
